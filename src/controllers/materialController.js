// src/controllers/materialController.js

// Importa o materialModel
const materialModel = require('../models/materialModel');

// Controller para listar todos os materiais GET /materiais
const listarMateriais = async (req, res) => {
    try {
        // Pede ao Model para buscar os dados
        const materiais = await materialModel.buscarTodos();
        res.json(materiais);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar materiais' });
    }
};

// Controller para obter um material por ID GET /materiais/:id
const obterMaterialPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const material = await materialModel.buscarPorId(id);
        if (material) {
            res.json(material);
        } else {
            res.status(444).json({ message: 'Material não encontrado.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar material.' });
    }
};

// Controller para criar um novo material
const criarMaterial = async (req, res) => {
    try {
        const { nomeMaterial, precoMaterial, unidadeMedida } = req.body;
        if (!nomeMaterial || !precoMaterial) {
            return res.status(400).json({ message: 'Nome e preço são campos obrigatórios.' });
        }
        // Pede ao Model para criar o novo material no banco
        const novoMaterial = await materialModel.criar(nomeMaterial, precoMaterial, unidadeMedida);
        res.status(201).json({ message: 'Material cadastrado com sucesso!', novoMaterial });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao cadastrar material' });
    }
};

// Controller para atualizar um material existente
const atualizarMaterial = async (req, res) => {
    try {
        const { id } = req.params;
        
        // const dadosDoMaterial = req.body;

        // // Validação simples
        // if (!dadosDoMaterial.nome || !dadosDoMaterial.preco) {
        //     return res.status(400).json({ message: 'Nome e preço são campos obrigatórios.' });
        // }

        // const linhasAfetadas = await materialModel.atualizar(id, dadosDoMaterial);

        // if (linhasAfetadas > 0) {
        //     res.json({ message: 'Material atualizado com sucesso!' });
        // } else {
        //     res.status(404).json({ message: 'Material não encontrado para atualização.' });
        // }
    } catch (error) {
        res.status(500).json({ message: 'Erro ao atualizar material.' });
    }
};

//
const deletarMaterial = async (req, res) => {
    try {
        const { id } = req.params;
        const linhasAfetadas = await materialModel.deletar(id);

        if (linhasAfetadas > 0) {
            res.json({ message: 'Material deletado com sucesso!' });
        } else {
            res.status(404).json({ message: 'Material não encontrado para exclusão.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar material.' });
    }
};

module.exports = {
    listarMateriais,
    obterMaterialPorId,
    criarMaterial,
    atualizarMaterial,
    deletarMaterial
};