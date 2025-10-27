let service = require("../service/estadiaService");

let listar = async (req, res, next) => {
  try {
    let estadias = await service.listarEstadias();
    res.json(estadias);
  } catch (err) {
    next(err);
  }
};

let buscar = async (req, res, next) => {
  try {
    let estadia = await service.buscarEstadiaPorId(Number(req.params.id));
    res.json(estadia);
  } catch (err) {
    next(err);
  }
};

let criar = async (req, res, next) => {
  try {
    let estadia = await service.criarEstadia(req.body);
    res.status(201).json(estadia);
  } catch (err) {
    next(err);
  }
};

let checkOut = async (req, res, next) => {
  try {
    let estadia = await service.realizarCheckOut(Number(req.params.id));
    res.json(estadia);
  } catch (err) {
    next(err);
  }
};

let atualizar = async (req, res, next) => {
  try {
    let estadia = await service.atualizarEstadia(Number(req.params.id), req.body);
    res.json(estadia);
  } catch (err) {
    next(err);
  }
};

let remover = async (req, res, next) => {
  try {
    await service.deletarEstadia(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

module.exports = { listar, buscar, criar, checkOut, atualizar, remover };
