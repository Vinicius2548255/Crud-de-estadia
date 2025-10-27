require("reflect-metadata");
let express = require("express");
let { AppDataSource } = require("./data/data-source");
let { errorMiddleware } = require("./middleware/errorMiddleware");
let clienteRouter = require("./router/clienteRouter");
let estadiaRouter = require("./router/estadiaRouter");
let relatorioRouter = require("./router/relatorioRouter");
let usuarioRouter = require("./router/usuarioRouter"); // ✅ NOVO
let { autenticarToken } = require("./middleware/authMiddleware");

let app = express();
app.use(express.json());

// Rotas públicas
app.use("/usuarios", usuarioRouter);

// Rotas protegidas
app.use("/clientes", autenticarToken, clienteRouter);
app.use("/estadias", autenticarToken, estadiaRouter);
app.use("/relatorios", autenticarToken, relatorioRouter);

app.use(errorMiddleware);

let PORT = 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Banco de dados conectado");
    app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));
  })
  .catch((err) => console.error("Erro ao iniciar o servidor:", err));
