// CONFIGURAÇÃO DO BANCO DE DADOS PostgreSQL COM DOTENV

// Importar dotenv e carregar variáveis do arquivo .env
require('dotenv').config();

const { Pool } = require('pg');

// CONFIGURA O POOL
//arquivo .env

const pool = new Pool({
  user: process.env.DB_USER,             // le os DBs do .env/ info pro pgadmin
  host: process.env.DB_HOST,             
  database: process.env.DB_NAME,         
  password: process.env.DB_PASSWORD,     
  port: parseInt(process.env.DB_PORT),   
});

// TESTAR 

pool.connect((erro, client, release) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', erro.message);
    console.error(' Verifique suas credenciais no arquivo .env');
  } else {
    console.log(' Conectado ao PostgreSQL!');
    release();  // Devolver a conexão ao pool
  }
});

// CRIA TABELA PRODUTOS 

const criarTabela = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS produtos (
      id SERIAL PRIMARY KEY,
      nome VARCHAR(255) NOT NULL,
      preco DECIMAL(10,2) NOT NULL,
      estoque INTEGER NOT NULL,
      categoria VARCHAR(100) NOT NULL
    )
  `;

  try {
    await pool.query(sql);
    console.log(' Tabela PRODUTOS verificada/criada');
  } catch (erro) {
    console.error('❌ Erro ao criar tabela PRODUTOS:', erro.message);
  }
};

criarTabela();


module.exports = pool;