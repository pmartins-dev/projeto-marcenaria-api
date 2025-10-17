// src/config/database.js
const sql = require('mssql');

// Configurações de conexão para o SQL Server
const CONFIG = {
    user: 'sa',
    password: 'Admin123',
    server: 'localhost',
    database: 'marcenaria_db',
    options: {
        encrypt: false,
        trustServerCertificate: true,
    }
};

async function getConnection() {
    try {
        const pool = await sql.connect(CONFIG);
        return pool;
    } catch (error) {
        console.error('Erro ao conectar ao SQL Server:', error);
    }
}

module.exports = {
    sql,
    getConnection
};