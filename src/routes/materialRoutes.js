const express = require('express');
const router = express.Router();

// Importa o controller de materiais
const materialController = require('../controllers/materialController');

// Define a rota para GET /materiais
// Quando essa rota for acessada, a função 'listarMateriais' do controller será executada
router.get('/', materialController.listarMateriais);

// Rota para POST /materiais (Criar um novo)
router.post('/', materialController.criarMaterial);

// Rota para GET /materiais/:id (Buscar um específico)
// O :id indica que esta parte da URL é um parâmetro
router.get('/:id', materialController.obterMaterialPorId);

// Rota para PUT /materiais/:id (Atualizar um material)
router.put('/:id', materialController.atualizarMaterial);

// Rota para DELETE /materiais/:id (Deletar um material)
router.delete('/:id', materialController.deletarMaterial);

// Exporta o router para ser usado no app.js
module.exports = router;