// src/controllers/materialController.js

const { sql, getConnection } = require('../config/database');

const listarMateriais = async (req, res) => {
    // ... seu código para listar materiais continua aqui, sem alterações
    try {
        const pool = await getConnection();
        // Adiciona esta verificação!
        if (!pool) {
            return res.status(500).json({ message: 'Erro crítico: a conexão com o banco de dados falhou.' });
        }
        const result = await pool.request().query('SELECT * FROM Materiais');
        res.json(result.recordset);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar materiais' });
    }
};

// Função para criar um novo material
const criarMaterial = async (req, res) => {
    // Pega os dados enviados no corpo (body) da requisição
    const { nome, preco, unidade_medida } = req.body;

    // Validação simples para ver se os dados necessários foram enviados
    if (!nome || !preco) {
        return res.status(400).json({ message: 'Nome e preço são campos obrigatórios.' });
    }

    try {
        const pool = await getConnection();
        if (!pool) {
            return res.status(500).json({ message: 'Erro crítico: a conexão com o banco de dados falhou.' });
        }

        // Executa a consulta SQL para inserir o novo material
        await pool.request()
            .input('nome', sql.VarChar(100), nome)
            .input('preco', sql.Decimal(10, 2), preco)
            .input('unidade_medida', sql.VarChar(20), unidade_medida)
            .query('INSERT INTO Materiais (nome, preco, unidade_medida) VALUES (@nome, @preco, @unidade_medida)');

        // Retorna uma resposta de sucesso (201 Created)
        res.status(201).json({ message: 'Material cadastrado com sucesso!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao cadastrar material' });
    }
};

module.exports = {
    listarMateriais,
    criarMaterial 
};