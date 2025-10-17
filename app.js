const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para o Express entender JSON no corpo das requisições
app.use(express.json());

// Importa a rota de materiais
const materialRoutes = require('./src/routes/materialRoutes');

app.get('/', (req, res)=>{
    res.send(' A API da Marcenaria está funcionado!');
});

// Usa a rota de materiais na aplicação
app.use('/materiais', materialRoutes);

app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});