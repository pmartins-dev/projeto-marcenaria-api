// src/models/materialModel.js

const { sql, getConnection } = require('../config/database');

const materialModel = {
    // Função para buscar todos os materiais
    buscarTodos: async () => {
        try {
            const pool = await getConnection();
            const result = await pool.request().query('SELECT * FROM Materiais');
            return result.recordset; // Apenas retorna os dados
        } catch (error) {
            console.error('Erro no model ao buscar materiais:', error);
            throw error; // Joga o erro para o controller tratar
        }
    },

    // Função para buscar um material específico pelo seu ID (UUID)
    buscarPorId: async (id) => {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('idParam', sql.UniqueIdentifier, id)
                .query('SELECT * FROM Materiais WHERE id = @idMaterial');
            return result.recordset[0]; // Retorna o primeiro resultado
        } catch (error) {
            console.error('Erro no model ao buscar material por ID:', error);
            throw error;
        }
    },

    // Função para criar um novo material
    criar: async (nomeMaterial, precoMaterial, unidadeMedida) => {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('nomeMaterial', sql.VarChar(100), nomeMaterial)
                .input('precoMaterial', sql.Decimal(10, 2), precoMaterial)
                .input('unidadeMedida', sql.VarChar(20), unidadeMedida)
                .query('INSERT INTO Materiais (nome, preco, unidade_medida) OUTPUT INSERTED.id VALUES (@nomeParam, @precoParam, @unidadeParam)');
            return result.recordset[0]; // Retorna o objeto com o novo ID
        } catch (error) {
            console.error('Erro no model ao criar material:', error);
            throw error;
        }
    },

    // Função para atualizar um material existente
    atualizar: async (id, dadosDoMaterial) => {
        try {
            const { nome, preco, unidade_medida } = dadosDoMaterial;
            const pool = await getConnection();
            const result = await pool.request()
                .input('idParam', sql.UniqueIdentifier, id)
                .input('nomeParam', sql.VarChar(100), nome)
                .input('precoParam', sql.Decimal(10, 2), preco)
                .input('unidadeParam', sql.VarChar(20), unidade_medida)
                .query('UPDATE Materiais SET nome = @nomeParam, preco = @precoParam, unidade_medida = @unidadeParam WHERE id = @idParam');
            
            // Retorna o número de linhas afetadas. Se for 1, a atualização funcionou.
            return result.rowsAffected[0];
        } catch (error) {
            console.error('Erro no model ao atualizar material:', error);
            throw error;
        }
    },

    // Função para deletar um material pelo seu ID
    deletar: async (id) => {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('idParam', sql.UniqueIdentifier, id)
                .query('DELETE FROM Materiais WHERE id = @idParam');
            
            // Retorna o número de linhas afetadas. Se for 1, a exclusão funcionou.
            return result.rowsAffected[0];
        } catch (error) {
            console.error('Erro no model ao deletar material:', error);
            throw error;
        }
    }
};

// Exporta o objeto com todas as funções do model
module.exports = materialModel;