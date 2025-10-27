let service = require("../service/relatorioService");

let gerar = async (req, res, next) => {
  try {
    let filtros = {
      clienteId: req.query.clienteId ? Number(req.query.clienteId) : undefined,
      mes: req.query.mes ? Number(req.query.mes) : undefined,
      ano: req.query.ano ? Number(req.query.ano) : undefined,
    };

    let relatorio = await service.gerarRelatorio(filtros);
    res.json(relatorio);
  } catch (err) {
    next(err);
  }
};

module.exports = { gerar };
