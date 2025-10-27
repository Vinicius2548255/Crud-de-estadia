let { AppDataSource } = require("../data/data-source");
let { Usuario } = require("../models/Usuario");

let usuarioRepository;

AppDataSource.initialize()
  .then(() => {
    usuarioRepository = AppDataSource.getRepository(Usuario);
    console.log("👤 Repositório de Usuário inicializado");
  })
  .catch((err) => console.error("Erro ao inicializar repositório de usuário:", err));

let getRepository = () => {
  if (!usuarioRepository) throw new Error("Repositório de usuário ainda não inicializado");
  return usuarioRepository;
};

module.exports = { getRepository };
