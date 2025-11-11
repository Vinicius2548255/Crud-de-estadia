const express = require("express");
const app = express();
const clienteRouter = require("./router/clienteRouter");

app.use(express.json());
app.use("/clientes", clienteRouter);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000 🚀");
});
