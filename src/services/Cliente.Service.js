let { getRepository } = require("../repository/clienteRepository");

let listarClientes = async () => {
  let repo = getRepository();
  return await repo.find();
};

let buscarClientePorId = async (id) => {
  let repo = getRepository();
  let cliente = await repo.findOneBy({ id });
  if (!cliente) throw new Error("Cliente não encontrado");
  return cliente;
};

let criarCliente = async (dados) => {
  let repo = getRepository();
  let { nome, cpf, telefone, email } = dados;

  if (!nome || !cpf || !telefone || !email) {
    throw new Error("Todos os campos são obrigatórios");
  }

  let existe = await repo.findOneBy({ cpf });
  if (existe) throw new Error("CPF já cadastrado");

  let novoCliente = repo.create({ nome, cpf, telefone, email });
  return await repo.save(novoCliente);
};

let atualizarCliente = async (id, dados) => {
  let repo = getRepository();
  let cliente = await repo.findOneBy({ id });
  if (!cliente) throw new Error("Cliente não encontrado");

  repo.merge(cliente, dados);
  return await repo.save(cliente);
};

let deletarCliente = async (id) => {
  let repo = getRepository();
  let cliente = await repo.findOneBy({ id });
  if (!cliente) throw new Error("Cliente não encontrado");
  return await repo.remove(cliente);
};

module.exports = {
  listarClientes,
  buscarClientePorId,
  criarCliente,
  atualizarCliente,
  deletarCliente,
};
