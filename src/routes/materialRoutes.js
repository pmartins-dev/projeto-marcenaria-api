const express = require('express');
const router = express.Router();

// Importa o controller de materiais
const materialController = require('../controllers/materialController');

// Define a rota para GET /materiais
// Quando essa rota for acessada, a função 'listarMateriais' do controller será executada
router.get('/', materialController.listarMateriais);

// Exporta o router para ser usado no app.js
module.exports = router;