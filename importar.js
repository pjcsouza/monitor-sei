// importar.js

// Cole aqui a sua lista antiga de links
const LINKS_ANTIGOS = [
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQjt3LCpWOIFnX07rcKx_UIjRp-XZCRboEsnkH2pDzx6q',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQg-dy9paZH2vnmCjgk05HNIvfiWOqAHdTY4m_5eXeJPI',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQiwm0Axy8wNBATbYa7x8e-fzB9AwQTCgHPYvbnRzbPHZ',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQnyO2f8j9Bf_XvnoSdFSqIXceGKkhBLHlul2hyFZLRHN',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQmLa1hivLYW8v-3JkSCwrXaQBJ94ErR6YdfEW8xwDIah',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQgZGPEEoyxNs2TCawGoz3XYDXwZ6oICurQjXVxdAJuNq',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQl3feGGbwVR5tWw5zQLIQd_zgo1dw0LoJ2JTEsa_PY7Y',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQrMu91gm7KaeCQlB3sbV36BUlhkhpr3aU0hqMoWk_9Qb',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQqaxTExgJ8e6OXhG7bPgxHG8ALBVLDO2bR8vgsRwmu5_',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQgiYBk66GNCvTPdQ76XIqwm-O8iky7CJooQppphSPjYW',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQmU-KaGNdhHAo7qmbYdneDoYIPtpU3xbJDr7TDvNFgij',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQkBo3wRRd9hS72pWdTQWNoepP7W0mRwnZnni2y8GBqoQ',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQpjTcrbVP0CTm1Ld2C4SOFX33-16tgskaaH_DHFpCYUD',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQgitfg31XzRQBryqhOljmZFyA4kWeWMxRa4eBm6VHazR',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQn7xAJWfFnW3Nc2YgI7w0DGZsAPuwvaOxT4zH3XS6EMg',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQr21DOKRChH8EoVFRvc5rKQ7GoFSElTSYoXYxgo9HZ0D',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQnplk7Zd-4lk7UckEj3Gqz1XfGJN7E1kqMzm5y4tHoY2',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQshsYiqU38Mi0sSLrSYExN18xRJ5Cbt4Tq33x_cIArkc',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQqLmROiBx9NM5m8yelV2aktjetOmfbYLxZBcPYcSu_m0',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQu2DOROgaxmD_Gz38mGZ-mfGHCGh-mlUHPjRgLGMS-gL',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQgU4tR-KUJ8hN0oaKeyqzOYdEKec7gTdePE1YaTsBXRS',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQt4qhO8Grl4XTIZ2iwv5aQUJ5Vqr0BYE1Pkok8P42YXU',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQiF1oO5zjkLhamMUv7xjQZjISqmiI8QNogYErD25vFIi',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQmRAj2rPPvoDReiPFseIskeFxe4Fg1p179mJmXzqoAhq',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQjfeOb71dFIJBukX6tBVYI-aLEj-xL4EmBBRW-quBAlth',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQhRpOv1XZgq_UbKKzBmr2tiBnSadHu1eexdWW6gdNP7M',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQl-XJlzqfN-ibWj6x0mQFwDuMDs2iesB0x9hlu-T45fb',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQtVCXvgU8mQr4txuxunjh26HcjLdZXrx9gFNbHIFNO-u',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQsOr4z0LH-ip-n5e6CTEiGWnUo_YpjgD09P09lytkyaa',
    'https://sei.ifpe.edu.br//sei/modulos/pesquisa/md_pesq_processo_exibir.php?BbXYk7LffKKS2wCsxtsYYXQOoZqPWkVGu2bDUGWzLkAEq5z9I6cTmg-9dkKpodEIcvZCMW2hWFcL5SM0sAasQmHtY1toJdqG6mhfD7EZArglzlxjAG_8iOsszvg7OheX'
];

async function iniciarImportacao() {
    console.log(`⏳ Iniciando importação de ${LINKS_ANTIGOS.length} processos...`);
    console.log(`Certifique-se de que o seu "node server.js" está rodando em outro terminal!\n`);

    let sucesso = 0;
    let falhas = 0;

    for (let i = 0; i < LINKS_ANTIGOS.length; i++) {
        const link = LINKS_ANTIGOS[i];
        
        try {
            // Fazemos uma chamada simulando o botão "Adicionar Processo" da tela
            const response = await fetch('http://localhost:3000/api/processos/novo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ link })
            });

            const data = await response.json();

            if (response.ok) {
                console.log(`[${i + 1}/${LINKS_ANTIGOS.length}] ✅ Cadastrado: ${data.numero}`);
                sucesso++;
            } else {
                console.log(`[${i + 1}/${LINKS_ANTIGOS.length}] ⚠️ Ignorado (já existe ou falhou): ${data.erro}`);
                falhas++;
            }
        } catch (error) {
            console.error(`[${i + 1}/${LINKS_ANTIGOS.length}] ❌ Erro de conexão com o servidor local.`);
            falhas++;
        }
        
        // Pequena pausa de 1 segundo para não sobrecarregar o SEI durante a importação em massa
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log(`\n🎉 Importação concluída!`);
    console.log(`Sucessos: ${sucesso} | Ignorados/Falhas: ${falhas}`);
    console.log(`Você já pode atualizar a página no navegador.`);
}

iniciarImportacao();