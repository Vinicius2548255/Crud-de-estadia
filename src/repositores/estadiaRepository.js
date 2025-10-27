let { AppDataSource } = require("../data/data-source");
let { Estadia } = require("../models/Estadia");

let estadiaRepository;

AppDataSource.initialize()
  .then(() => {
    estadiaRepository = AppDataSource.getRepository(Estadia);
    console.log("📦 Repositório Estadia inicializado");
  })
  .catch((err) => console.error("Erro ao inicializar repositório Estadia:", err));

let getRepository = () => {
  if (!estadiaRepository) throw new Error("Repositório ainda não inicializado");
  return estadiaRepository;
};

module.exports = { getRepository };
