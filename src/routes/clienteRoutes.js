const express = require('express');
const router = express.Router();

const clienteController = require('../controllers/clienteController');

// Define a rota para GET /clientes
// Quando essa rota for acessada, a função 'listarClientes' do controller será executada
router.get('/', clienteController.listarClientes);

// Exporta o router para ser usado no app.js
module.exports = router;