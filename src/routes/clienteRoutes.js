const express = require('express');
const router = express.Router();

const clienteController = require('../controllers/clienteController');

// Define a rota para GET /clientes
// Quando essa rota for acessada, a função 'listarClientes' do controller será executada
router.get('/', clienteController.listarClientes);

// Rota para POST /clientes (Criar um novo cliente)
router.post('/', clienteController.criarCliente);

// Rota para GET /cliente/:id (Buscar um específico)
// O :id indica que esta parte da URL é um parâmetro
router.get('/:id',clienteController.obterClientePorId);

// Rota para PUT /clientes/:id (Atualizar um cliente)
router.put('/:id', clienteController.atualizarCliente);

// Rota para DELETE /clientes/:id (Deletar um cliente)
router.delete('/:id', clienteController.deletarCliente);

// Exporta o router para ser usado no app.js
module.exports = router;