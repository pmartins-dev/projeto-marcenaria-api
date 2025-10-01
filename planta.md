/projeto-marcenaria
|
|-- /node_modules
|
|-- /src
|   |-- /config
|   |   `-- database.js        // Código de conexão com o banco de dados
|   |
|   |-- /controllers
|   |   |-- clienteController.js   // Lógica para criar, listar, etc., clientes
|   |   |-- materialController.js  // Lógica para os materiais
|   |   `-- orcamentoController.js // Lógica para os orçamentos
|   |
|   |-- /models
|   |   |-- cliente.js           // Molde/Estrutura da tabela de clientes
|   |   |-- material.js          // Molde/Estrutura da tabela de materiais
|   |   `-- orcamento.js         // Molde/Estrutura da tabela de orçamentos
|   |
|   |-- /routes
|   |   |-- clienteRoutes.js     // Rotas relacionadas a /clientes
|   |   |-- materialRoutes.js    // Rotas relacionadas a /materiais
|   |   `-- orcamentoRoutes.js   // Rotas relacionadas a /orcamentos
|   |
|   `-- app.js                 // <-- O coração do projeto, inicia o servidor
|
|-- .gitignore                 // <-- Importante! Para ignorar a pasta node_modules
|-- package-lock.json
`-- package.json