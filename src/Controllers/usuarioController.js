const usuarios = [];

// Registrar novo usuário
exports.registrar = (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ mensagem: "Nome, e-mail e senha são obrigatórios" });
  }

  // Verifica se o e-mail já existe
  const existente = usuarios.find(u => u.email === email);
  if (existente) {
    return res.status(400).json({ mensagem: "E-mail já cadastrado" });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email,
    senha // ⚠️ Em um projeto real, você usaria bcrypt para criptografar a senha!
  };

  usuarios.push(novoUsuario);

  res.status(201).json({
    mensagem: "Usuário registrado com sucesso",
    usuario: { id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email }
  });
};

// Login de usuário
exports.login = (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ mensagem: "E-mail e senha são obrigatórios" });
  }

  const usuario = usuarios.find(u => u.email === email && u.senha === senha);

  if (!usuario) {
    return res.status(401).json({ mensagem: "Credenciais inválidas" });
  }

  res.status(200).json({
    mensagem: "Login realizado com sucesso",
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email }
  });
};
