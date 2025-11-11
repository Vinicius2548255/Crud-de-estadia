let service = require("../service/relatorioService");

// Gera relatório aplicando filtros (clienteId, mês e ano)
let gerar = async (req, res, next) => {
  try {
    let filtros = {
      clienteId: req.query.clienteId ? Number(req.query.clienteId) : undefined,
      mes: req.query.mes ? Number(req.query.mes) : undefined,
      ano: req.query.ano ? Number(req.query.ano) : undefined,
    };

    let relatorio = await service.gerarRelatorio(filtros);
    res.status(200).json(relatorio);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensagem: "Erro ao gerar relatório", erro: err.message });
  }
};

module.exports = { gerar };
