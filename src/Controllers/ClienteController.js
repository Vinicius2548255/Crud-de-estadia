let service = require("../service/clienteService");

let listar = async (req, res, next) => {
  try {
    let clientes = await service.listarClientes();
    res.json(clientes);
  } catch (err) {
    next(err);
  }
};

let buscar = async (req, res, next) => {
  try {
    let cliente = await service.buscarClientePorId(Number(req.params.id));
    res.json(cliente);
  } catch (err) {
    next(err);
  }
};

let criar = async (req, res, next) => {
  try {
    let cliente = await service.criarCliente(req.body);
    res.status(201).json(cliente);
  } catch (err) {
    next(err);
  }
};

let atualizar = async (req, res, next) => {
  try {
    let cliente = await service.atualizarCliente(Number(req.params.id), req.body);
    res.json(cliente);
  } catch (err) {
    next(err);
  }
};

let remover = async (req, res, next) => {
  try {
    await service.deletarCliente(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

module.exports = { listar, buscar, criar, atualizar, remover };
