// src/models/clientelModel.js

const { sql, getConnection } = require('../config/database');

const clienteModel = {
    // Função para buscar todos os clientes
    buscarTodos: async () => {
        try {
            const pool = await getConnection();
            const result = await pool.request().query('SELECT * FROM Clientes');
            return result.recordset; // Apenas retorna os dados
        } catch (error) {
            console.error('Erro no model ao buscar clientes:', error);
            throw error; // Joga o erro para o controller tratar
        }
    },

    // Função para buscar um cliente específico pelo seu ID (UUID)
    buscarPorId: async (id) => {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('idParam', sql.UniqueIdentifier, id)
                .query('SELECT * FROM Clientes WHERE id = @idParam');
            return result.recordset[0]; // Retorna o primeiro resultado
        } catch (error) {
            console.error('Erro no model ao buscar cliente por ID:', error);
            throw error;
        }
    },

    // Função para criar um novo material
    criar: async (nome, telefone, email, endereco, tipo_residencia, detalhes_instalacao) => {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('nomeParam', sql.VarChar(100), nome)
                .input('telefoneParam', sql.Decimal(10, 2), telefone)
                .input('emailParam', sql.VarChar(20), unidade_medida)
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
module.exports = clienteModel;