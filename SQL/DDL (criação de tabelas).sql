
---------------------------------------------------------------------
-- CRIAÇÃO DA TABELA DE MATERIAIS
-- Usamos UNIQUEIDENTIFIER (UUID) como ID, seguindo a prática
-- profissional que você vê no seu PDF
---------------------------------------------------------------------
CREATE TABLE Materiais (
    idMaterial UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    nomeMaterial VARCHAR(100) NOT NULL,
    precoMaterial DECIMAL(10, 2) NOT NULL,
    unidadeMedida VARCHAR(20)
);


---------------------------------------------------------------------
-- CRIAÇÃO DA TABELA DE CLIENTES
-- Também usando UUID para manter o padrão do banco
---------------------------------------------------------------------
CREATE TABLE Clientes (
    idCliente UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    nomeCliente VARCHAR(150) NOT NULL,
    telefoneCliente VARCHAR(20) NOT NULL,
    emailCliente VARCHAR(100),
    enderecoCliente VARCHAR(255),
    tipoResidencia VARCHAR(50), -- Para "casa" ou "apartamento"
    detalhesInstalacao TEXT -- Para "precisa subir escada" etc.
);

