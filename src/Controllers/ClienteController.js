const clientes = []; // Exemplo de array em memória (poderia ser banco de dados)

// Listar todos os clientes
exports.listar = (req, res) => {
  res.status(200).json(clientes);
};

// Buscar cliente por ID
exports.buscar = (req, res) => {
  const { id } = req.params;
  const cliente = clientes.find(c => c.id == id);

  if (!cliente) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }

  res.status(200).json(cliente);
};

// Criar novo cliente
exports.criar = (req, res) => {
  const { nome, cpf, telefone, email } = req.body;

  if (!nome || !cpf) {
    return res.status(400).json({ mensagem: "Nome e CPF são obrigatórios" });
  }

  const novoCliente = {
    id: clientes.length + 1,
    nome,
    cpf,
    telefone,
    email
  };

  clientes.push(novoCliente);

  res.status(201).json({ mensagem: "Cliente criado com sucesso", cliente: novoCliente });
};

// Atualizar cliente existente
exports.atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, cpf, telefone, email } = req.body;

  const cliente = clientes.find(c => c.id == id);

  if (!cliente) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }

  cliente.nome = nome || cliente.nome;
  cliente.cpf = cpf || cliente.cpf;
  cliente.telefone = telefone || cliente.telefone;
  cliente.email = email || cliente.email;

  res.status(200).json({ mensagem: "Cliente atualizado com sucesso", cliente });
};

// Remover cliente
exports.remover = (req, res) => {
  const { id } = req.params;
  const index = clientes.findIndex(c => c.id == id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Cliente não encontrado" });
  }

  clientes.splice(index, 1);
  res.status(200).json({ mensagem: "Cliente removido com sucesso" });
};
