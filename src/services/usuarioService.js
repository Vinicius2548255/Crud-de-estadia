let bcrypt = require("bcryptjs");
let jwt = require("jsonwebtoken");
let { getRepository } = require("../repository/usuarioRepository");

let JWT_SECRET = "segredo-super-seguro"; // ideal: use variável de ambiente

// Criar usuário (cadastro)
let criarUsuario = async (dados) => {
  let repo = getRepository();

  let { nomeCompleto, email, senha } = dados;

  if (!nomeCompleto || !email || !senha) throw new Error("Todos os campos são obrigatórios");

  let existente = await repo.findOneBy({ email });
  if (existente) throw new Error("E-mail já cadastrado");

  let hash = await bcrypt.hash(senha, 10);

  let novo = repo.create({
    nomeCompleto,
    email,
    senha: hash,
  });

  return await repo.save(novo);
};

// Autenticar usuário (login)
let autenticar = async (email, senha) => {
  let repo = getRepository();
  let usuario = await repo.findOneBy({ email });

  if (!usuario) throw new Error("Usuário não encontrado");

  let senhaValida = await bcrypt.compare(senha, usuario.senha);
  if (!senhaValida) throw new Error("Senha incorreta");

  let token = jwt.sign(
    { id: usuario.id, email: usuario.email },
    JWT_SECRET,
    { expiresIn: "2h" }
  );

  return {
    mensagem: "Login realizado com sucesso",
    token,
    usuario: {
      id: usuario.id,
      nomeCompleto: usuario.nomeCompleto,
      email: usuario.email,
    },
  };
};

module.exports = { criarUsuario, autenticar };
