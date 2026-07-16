// server.js
const express = require('express');
const cheerio = require('cheerio');
const path = require('path');
const db = require('./database'); 

const app = express();
const PORT = 3000;

app.use(express.json()); 
app.use(express.static(path.join(__dirname, 'public'))); 

// ==========================================
// CONFIGURAÇÕES DO SCRAPER
// ==========================================
// Deixe vazio para gerenciar tudo exclusivamente pela tela!
const LINKS_INICIAIS = []; 
const TEMPO_LOOP_SEGUNDOS = 120;

let estadoMonitoramento = {};
let ultimaVarreduraGeral = null;

// Busca os links salvos no banco de dados
async function obterTodosOsLinks() {
    return new Promise((resolve) => {
        db.all('SELECT link FROM processos WHERE link IS NOT NULL', [], (err, rows) => {
            if (err) {
                console.error('Erro ao buscar links do banco:', err);
                resolve([...LINKS_INICIAIS]);
            } else {
                const linksBanco = rows.map(r => r.link);
                const todosOsLinks = [...new Set([...LINKS_INICIAIS, ...linksBanco])];
                resolve(todosOsLinks.filter(url => url && url.startsWith('http')));
            }
        });
    });
}

async function monitorarLink(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
        
        const html = await response.text();
        const $ = cheerio.load(html);

        const titulo = $('#tblCabecalho tbody tr').eq(1).find('td').eq(1).text().trim() || 'Processo sem título';
        const concluidas = $('tr.andamentoConcluido').length;
        const emAberto = $('tr.andamentoAberto, tr.andammentoAberto').length;
        const total = concluidas + emAberto;

        const qtdDocumentos = $('#tblDocumentos tbody tr').length;

        const ultimaMovimentacaoTr = $('#tblHistorico tbody tr').eq(1);
        const colunasMovimentacao = ultimaMovimentacaoTr.find('td');
        
        const dataStr = $(colunasMovimentacao[0]).text().trim();
        const unidade = $(colunasMovimentacao[1]).text().trim();
        const descricao = $(colunasMovimentacao[2]).text().trim();

        const ultimaLinhaDoc = $('#tblDocumentos tbody tr').last();
        const ultimoDocumentoInfo = ultimaLinhaDoc.find('td').eq(4).text().trim() || 'Nenhum documento';

        let houveMudanca = false;
        let mudouDocumentos = false;

        if (estadoMonitoramento[url]) {
            const anterior = estadoMonitoramento[url];
            if (anterior.concluidas !== concluidas || anterior.emAberto !== emAberto) {
                houveMudanca = true;
            }
            if (anterior.qtdDocumentos !== undefined && anterior.qtdDocumentos !== qtdDocumentos) {
                houveMudanca = true;
                mudouDocumentos = true;
            }
        }

        estadoMonitoramento[url] = {
            url, titulo, concluidas, emAberto, total,
            qtdDocumentos, mudouDocumentos, 
            ultimaMovimentacao: { data: dataStr, unidade, descricao },
            ultimoDocumento: ultimoDocumentoInfo,
            houveMudanca, ultimaChecagem: new Date().toLocaleTimeString()
        };

    } catch (erro) {
        console.error(`Erro ao monitorar ${url}: ${erro.message}`);
        estadoMonitoramento[url] = { url, titulo: 'Erro ao carregar', erro: erro.message };
    }
}

async function iniciarMonitoramento() {
    console.log(`\n[${new Date().toLocaleTimeString()}] Iniciando varredura...`);
    
    const linksParaMonitorar = await obterTodosOsLinks();
    
    // Se o banco estiver vazio, apenas aguarda o próximo ciclo sem quebrar o servidor
    if (linksParaMonitorar.length === 0) {
        console.log("Nenhum processo cadastrado. Aguardando novos processos pela interface...");
    }

    for (const url of linksParaMonitorar) {
        if(url && url !== 'LINK_1_AQUI') await monitorarLink(url);
    }
    ultimaVarreduraGeral = new Date().toLocaleTimeString();
    
    setTimeout(iniciarMonitoramento, TEMPO_LOOP_SEGUNDOS * 1000);
}

// ==========================================
// ROTAS E API
// ==========================================
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Retorna os dados raspados do SEI
app.get('/api/dados', (req, res) => {
    res.json({
        ultimaVarredura: ultimaVarreduraGeral,
        processos: Object.values(estadoMonitoramento)
    });
});

// Retorna os dados salvos no SQLite
app.get('/api/processos/custom', (req, res) => {
    db.all('SELECT * FROM processos', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        res.json(rows);
    });
});

// Rota: Adicionar Novo Processo pela URL
app.post('/api/processos/novo', async (req, res) => {
    const { link } = req.body;
    
    if (!link || !link.startsWith('http')) {
        return res.status(400).json({erro: 'Por favor, insira um link válido iniciado com http ou https.'});
    }

    try {
        const response = await fetch(link);
        if (!response.ok) throw new Error('O sistema SEI não respondeu corretamente (Erro HTTP).');
        
        const html = await response.text();
        const $ = cheerio.load(html);
        const numeroProcesso = $('#tblCabecalho tbody tr').eq(1).find('td').eq(1).text().trim();
        
        if (!numeroProcesso) {
            throw new Error('Não foi possível encontrar o número do processo nesta página. Verifique se é o link correto.');
        }

        db.run(`INSERT INTO processos (numero, link) VALUES (?, ?)`, [numeroProcesso, link], function(err) {
            if (err) {
                 if(err.message.includes('UNIQUE')) {
                     return res.status(400).json({ erro: 'Este processo já está cadastrado no sistema!' });
                 }
                 return res.status(500).json({ erro: 'Erro ao salvar no banco: ' + err.message });
            }
            
            monitorarLink(link).then(() => {
                console.log(`✅ Novo processo adicionado via Web: ${numeroProcesso}`);
                res.json({ success: true, numero: numeroProcesso });
            });
        });
    } catch (erro) {
        res.status(400).json({ erro: 'Falha ao validar o link do SEI: ' + erro.message });
    }
});

// Rota: Salvar as alterações customizadas (Status, Campus, etc)
app.post('/api/processos/custom', (req, res) => {
    const { 
        numero, link, descricao, analise_pessoal, status, 
        campus, eixo_profissional, vagas, inscricoes, provavel_campus_novo_ciclo 
    } = req.body;
    
    const query = `
        INSERT INTO processos (
            numero, link, descricao, analise_pessoal, status, 
            campus, eixo_profissional, vagas, inscricoes, provavel_campus_novo_ciclo
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(numero) DO UPDATE SET
            descricao = excluded.descricao,
            analise_pessoal = excluded.analise_pessoal,
            status = excluded.status,
            campus = excluded.campus,
            eixo_profissional = excluded.eixo_profissional,
            vagas = excluded.vagas,
            inscricoes = excluded.inscricoes,
            provavel_campus_novo_ciclo = excluded.provavel_campus_novo_ciclo
    `;
    
    db.run(query, [
        numero, link, descricao, analise_pessoal, status, 
        campus, eixo_profissional, vagas, inscricoes, provavel_campus_novo_ciclo
    ], function(err) {
        if (err) {
            console.error('❌ Erro ao salvar customização:', err.message);
            return res.status(500).json({ erro: err.message });
        }
        res.json({ success: true });
    });
});

// NOVA ROTA: EXCLUIR Processo
app.delete('/api/processos/custom', (req, res) => {
    const { link } = req.body;

    if (!link) return res.status(400).json({ erro: 'Link não fornecido para exclusão.' });

    db.run('DELETE FROM processos WHERE link = ?', [link], function(err) {
        if (err) {
            console.error('❌ Erro ao excluir processo do banco:', err.message);
            return res.status(500).json({ erro: err.message });
        }
        
        // Remove da memória para interromper a varredura instantaneamente
        if (estadoMonitoramento[link]) {
            delete estadoMonitoramento[link];
        }
        
        console.log(`🗑️ Processo excluído permanentemente: ${link}`);
        res.json({ success: true });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    // Inicia a varredura (mesmo se o banco estiver vazio, ele entra no ciclo esperando adições)
    iniciarMonitoramento();
});