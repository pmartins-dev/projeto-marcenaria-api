// Lista de materiais de exemplo (dados "mockados" ou falsos)
const materiais = [
    { id: 1, nome: 'Chapa de MDF 18mm Branca', preco: 350.00 },
    { id: 2, nome: 'Corrediça Telescópica 40cm', preco: 25.50 },
    { id: 3, nome: 'Puxador Alumínio 15cm', preco: 12.00 }
];

// Função para listar todos os materiais
const listarMateriais = (req, res) => {
    // Retorna a lista de materiais como uma resposta JSON
    res.json(materiais);
};

// Exporta a função para que ela possa ser usada em outros arquivos
module.exports = {
    listarMateriais
};