// Importar o Express
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// MIDDLEWARES
app.use(express.static('./src/public')); 

// Middleware para processar JSON no body das requisições
app.use(express.json());

// IMPORTAR ROTAS
// Importar as rotas de PRODUTOS 
const produtoRoutes = require('./src/routes/produtoRoutes');

// REGISTRAR ROTAS
// Todas as rotas de produtos ficarão disponíveis em /produtos
app.use('/produtos', produtoRoutes);

app.get('/', (req, res) => {
  res.json({ 
    mensagem: '🛒 API de PRODUTOS com PostgreSQL',
    versao: '3.0',
    banco: 'PostgreSQL',
    arquitetura: 'MVC',
    rotas_disponiveis: {
      listar_todos: 'GET /produtos',
      buscar_por_id: 'GET /produtos/:id',
      buscar_por_nome: 'GET /produtos/nome/:nome',
      criar: 'POST /produtos',
      atualizar: 'PUT /produtos/:id',
      deletar: 'DELETE /produtos/:id'
    }
  });
});

// INICIAR O SERVIDOR
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📊 Banco: ${process.env.DB_NAME || 'PostgreSQL'}`);
  console.log(`🏠 Host: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}`);
  console.log('='.repeat(50));
});