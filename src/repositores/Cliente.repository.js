let { AppDataSource } = require("../data/data-source");
let { Cliente } = require("../models/Cliente");

let clienteRepository;

AppDataSource.initialize()
  .then(() => {
    clienteRepository = AppDataSource.getRepository(Cliente);
    console.log("📦 Repositório Cliente inicializado");
  })
  .catch((err) => console.error("Erro ao inicializar repositório:", err));

let getRepository = () => {
  if (!clienteRepository) throw new Error("Repositório ainda não inicializado");
  return clienteRepository;
};

module.exports = { getRepository };
