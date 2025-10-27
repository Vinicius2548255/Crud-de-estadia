let { AppDataSource } = require("../data/data-source");
let { Estadia } = require("../models/Estadia");

let relatorioRepository;

AppDataSource.initialize()
  .then(() => {
    relatorioRepository = AppDataSource.getRepository(Estadia);
    console.log("📊 Repositório de Relatório inicializado");
  })
  .catch((err) => console.error("Erro ao inicializar repositório de relatório:", err));

let getRepository = () => {
  if (!relatorioRepository) {
    throw new Error("Repositório de relatório ainda não inicializado");
  }
  return relatorioRepository;
};

module.exports = { getRepository };
