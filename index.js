// index.js

const express = require('express');
const app = express();
const port = 3000; 

// Middleware para processar JSON nas requisições
app.use(express.json());

// Rota principal (teste)
app.get('/', (req, res) => {
  res.send('API do Sistema para Hotel funcionando!');
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`[✔] Servidor rodando no modo dev em http://localhost:${port}`);
});