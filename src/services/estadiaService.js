let { getRepository } = require("../repository/estadiaRepository");
let { getRepository: getClienteRepo } = require("../repository/clienteRepository");

// Função auxiliar para calcular o valor total
let calcularValorTotal = (checkIn, checkOut, valorDiaria) => {
  let inicio = new Date(checkIn);
  let fim = new Date(checkOut);

  // Calcula diferença em milissegundos -> dias
  let diffMs = fim - inicio;
  let diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24)); // arredonda para cima

  return diffDias * valorDiaria;
};

let listarEstadias = async () => {
  let repo = getRepository();
  return await repo.find();
};

let buscarEstadiaPorId = async (id) => {
  let repo = getRepository();
  let estadia = await repo.findOneBy({ id });
  if (!estadia) throw new Error("Estadia não encontrada");
  return estadia;
};

let criarEstadia = async (dados) => {
  let repo = getRepository();
  let clienteRepo = getClienteRepo();

  let { numeroQuarto, valorDiaria, clienteId } = dados;

  if (!numeroQuarto || !valorDiaria || !clienteId) {
    throw new Error("Campos obrigatórios: numeroQuarto, valorDiaria, clienteId");
  }

  let cliente = await clienteRepo.findOneBy({ id: clienteId });
  if (!cliente) throw new Error("Cliente não encontrado");

  let nova = repo.create({
    numeroQuarto,
    valorDiaria,
    cliente,
  });

  return await repo.save(nova);
};

// 🔁 Realizar Check-out
let realizarCheckOut = async (id) => {
  let repo = getRepository();
  let estadia = await repo.findOneBy({ id });

  if (!estadia) throw new Error("Estadia não encontrada");
  if (estadia.dataHoraCheckOut) throw new Error("Check-out já realizado");

  let agora = new Date();
  estadia.dataHoraCheckOut = agora;
  estadia.valorTotal = calcularValorTotal(estadia.dataHoraCheckIn, agora, estadia.valorDiaria);

  return await repo.save(estadia);
};

let atualizarEstadia = async (id, dados) => {
  let repo = getRepository();
  let estadia = await repo.findOneBy({ id });
  if (!estadia) throw new Error("Estadia não encontrada");

  repo.merge(estadia, dados);
  return await repo.save(estadia);
};

let deletarEstadia = async (id) => {
  let repo = getRepository();
  let estadia = await repo.findOneBy({ id });
  if (!estadia) throw new Error("Estadia não encontrada");
  return await repo.remove(estadia);
};

module.exports = {
  listarEstadias,
  buscarEstadiaPorId,
  criarEstadia,
  realizarCheckOut,
  atualizarEstadia,
  deletarEstadia,
};
