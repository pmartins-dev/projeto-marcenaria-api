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
                .input('nomeParam', sql.VarChar(150), nome)
                .input('telefoneParam', sql.VarChar(20), telefone)
                .input('emailParam', sql.VarChar(100), email)
                .input('enderecoParam', sql.VarChar(255), endereco)
                .input('tipo_residenciaParam', sql.VarChar(50), tipo_residencia)
                .query('INSERT INTO Clientes (nome, telefone, email, endereco, tipo_residencia) OUTPUT INSERTED.id VALUES (@nomeParam, @telefoneParam, @emailParam, @enderecoParam, @tipo_residenciaParam)');
            return result.recordset[0]; // Retorna o objeto com o novo ID
        } catch (error) {
            console.error('Erro no model ao criar clientes:', error);
            throw error;
        }
    },

    // Função para atualizar um cliente existente
    atualizar: async (id, dadosDoCliente) => {
        try {
            const { nome, telefone, email, endereco, tipo_residencia } = dadosDoCliente;
            const pool = await getConnection();
            const result = await pool.request()
                .input('idParam', sql.UniqueIdentifier, id)
                .input('nomeParam', sql.VarChar(150), nome)
                .input('telefoneParam', sql.VarChar(20), telefone)
                .input('emailParam', sql.VarChar(100), email)
                .input('enderecoParam', sql.VarChar(255), endereco)
                .input('tipo_residenciaParam', sql.VarChar(50), tipo_residencia)
                .query('UPDATE Clientes SET nome = @nomeParam, telefone = @telefoneParam, email = @emailParam, endereco = @enderecoParam, tipo_residencia = @tipo_residenciaParam WHERE id = @idParam');
            
            // Retorna o número de linhas afetadas. Se for 1, a atualização funcionou.
            return result.rowsAffected[0];
        } catch (error) {
            console.error('Erro no model ao atualizar cliente:', error);
            throw error;
        }
    },

    // Função para deletar um cliente pelo seu ID
    deletar: async (id) => {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('idParam', sql.UniqueIdentifier, id)
                .query('DELETE FROM Clientes WHERE id = @idParam');
            
            // Retorna o número de linhas afetadas. Se for 1, a exclusão funcionou.
            return result.rowsAffected[0];
        } catch (error) {
            console.error('Erro no model ao deletar cliente:', error);
            throw error;
        }
    }
};

// Exporta o objeto com todas as funções do model
module.exports = clienteModel;