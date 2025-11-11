// src/controllers/clienteController.js

// Importa o clienteModel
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

// Controller para obter um cliente por ID
const obterClientePorId = async (req, res) => {
    try {
        const { id } = req.params;
        const cliente = await clienteModel.buscarPorId(id);
        if (cliente) {
            res.json(cliente);
        } else {
            res.status(444).json({ message: 'Cliente não encontrado.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar cliente.' });
    }
};

// Controller para criar um novo cliente
const criarCliente = async (req, res) => {
    try {
        const { nome, telefone, email, endereco, tipo_residencia, detalhes_instalacao } = req.body;
        if (!nome) {
            return res.status(400).json({ message: 'Nome é um campo obrigatório.' });
        }
        // Pede ao Model para criar o novo cliente no banco
        const novoCliente = await clienteModel.criar(nome, telefone, email, endereco, tipo_residencia, detalhes_instalacao);
        res.status(201).json({ message: 'Cliente cadastrado com sucesso!', novoCliente });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao cadastrar cliente' });
    }
};

// Controller para atualizar um cliente existente
const atualizarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const dadosDoCliente = req.body;

        // Validação simples
        if (!dadosDoCliente.nome) {
            return res.status(400).json({ message: 'Nome é um campo obrigatório.' });
        }

        const linhasAfetadas = await clienteModel.atualizar(id, dadosDoCliente);

        if (linhasAfetadas > 0) {
            res.json({ message: 'Cliente atualizado com sucesso!' });
        } else {
            res.status(404).json({ message: 'Cliente não encontrado para atualização.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar cliente.' });
    }
};

//
const deletarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const linhasAfetadas = await clienteModel.deletar(id);

        if (linhasAfetadas > 0) {
            res.json({ message: 'Cliente deletado com sucesso!' });
        } else {
            res.status(404).json({ message: 'Cliente não encontrado para exclusão.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar cliente.' });
    }
};

module.exports = {
    listarClientes,
    obterClientePorId,
    criarCliente,
    atualizarCliente,
    deletarCliente
}