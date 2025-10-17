// src/controllers/materialController.js

// Importa o materialModel
const clienteModel = require('../models/clienteModel');

// Controller para listar todos os materiais
const listarClientes = async (req, res) => {
    try {
        // Pede ao Model para buscar os dados
        const clientes = await clienteModel.buscarTodos();
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar clientes' });
    }
};

module.exports = {
    listarClientes
}