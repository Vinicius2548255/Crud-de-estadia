let service = require("../service/usuarioService");

let registrar = async (req, res, next) => {
  try {
    let novo = await service.criarUsuario(req.body);
    res.status(201).json({ mensagem: "Usuário cadastrado com sucesso", usuario: novo });
  } catch (err) {
    next(err);
  }
};

let login = async (req, res, next) => {
  try {
    let { email, senha } = req.body;
    let resultado = await service.autenticar(email, senha);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
};

module.exports = { registrar, login };
