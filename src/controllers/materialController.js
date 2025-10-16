// src/controllers/materialController.js

const { sql, getConnection } = require('../config/database');

const listarMateriais = async (req, res) => {
    try {
        const pool = await getConnection();
        const result = await pool.request().query('SELECT * FROM Materiais');
        res.json(result.recordset);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar materiais' });
    }
};

module.exports = {
    listarMateriais
};