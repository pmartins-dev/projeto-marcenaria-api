// src/config/database.js
const sql = require('mssql');

// Configurações de conexão para o SQL Server
const config = {
    user: 'sa',
    password: '77553322',
    server: 'localhost',
    database: 'marcenaria_db',
    options: {
        encrypt: false,
        trustServerCertificate: true, // Necessário por causa do erro de certificado que vimos
        instanceName: 'SQLEXPRESS'   // <-- MUITO IMPORTANTE! Informa o nome da sua instância
    }
};

async function getConnection() {
    try {
        const pool = await sql.connect(config);
        return pool;
    } catch (error) {
        console.error('Erro ao conectar ao SQL Server:', error);
    }
}

module.exports = {
    sql,
    getConnection
};