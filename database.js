// database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'banco_sei.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err.message);
    } else {
        console.log('📦 Conectado ao banco de dados SQLite.');
    }
});

db.serialize(() => {
    // Ativa chaves estrangeiras
    db.run('PRAGMA foreign_keys = ON;');

    // 1) Banco de Professores
    db.run(`CREATE TABLE IF NOT EXISTS professores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        siape TEXT UNIQUE NOT NULL,
        lotacao TEXT NOT NULL
    )`);

    // 2) Banco de Processos (Atualizado com Eixos, Campi e Vagas)
    db.run(`CREATE TABLE IF NOT EXISTS processos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        numero TEXT UNIQUE NOT NULL,
        link TEXT UNIQUE,
        data_geracao DATE,
        descricao TEXT,
        analise_pessoal TEXT,
        status TEXT,
        campus TEXT,
        eixo_profissional TEXT,
        vagas INTEGER,
        inscricoes INTEGER,
        provavel_campus_novo_ciclo TEXT
    )`);

    // 3) Banco de Andamentos
    db.run(`CREATE TABLE IF NOT EXISTS andamentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        processo_id INTEGER,
        data DATE,
        hora TIME,
        unidade TEXT,
        descricao TEXT,
        status TEXT CHECK(status IN ('aberto', 'concluido')),
        FOREIGN KEY (processo_id) REFERENCES processos(id) ON DELETE CASCADE
    )`);

    // 4) Banco de Protocolos
    db.run(`CREATE TABLE IF NOT EXISTS protocolos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        processo_id INTEGER,
        num_documento TEXT,
        tipo TEXT,
        data DATE,
        data_inclusao DATE,
        unidade TEXT,
        FOREIGN KEY (processo_id) REFERENCES processos(id) ON DELETE CASCADE
    )`);

    // 5) Banco Ciclo de Remoção
    db.run(`CREATE TABLE IF NOT EXISTS ciclos_remocao (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        edital TEXT NOT NULL,
        periodo TEXT NOT NULL
    )`);

    // 6) Banco Vagas de Remoção
    db.run(`CREATE TABLE IF NOT EXISTS vagas_remocao (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        processo_id INTEGER,
        ciclo_id INTEGER,
        eixo_prof TEXT,
        regime TEXT,
        lotacao TEXT,
        FOREIGN KEY (processo_id) REFERENCES processos(id),
        FOREIGN KEY (ciclo_id) REFERENCES ciclos_remocao(id)
    )`);

    // 7) Banco Inscritos na Remoção
    db.run(`CREATE TABLE IF NOT EXISTS inscritos_remocao (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        professor_id INTEGER,
        vaga_remocao_id INTEGER,
        FOREIGN KEY (professor_id) REFERENCES professores(id),
        FOREIGN KEY (vaga_remocao_id) REFERENCES vagas_remocao(id)
    )`);
});

module.exports = db;