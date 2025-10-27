let { getRepository } = require("../repository/estadiaRepository");

// Gera relatório de estadias filtrando por cliente, mês e ano
let gerarRelatorio = async (filtros) => {
  let repo = getRepository();
  let query = repo.createQueryBuilder("estadia").leftJoinAndSelect("estadia.cliente", "cliente");

  // Filtros opcionais
  if (filtros.clienteId) {
    query.andWhere("cliente.id = :clienteId", { clienteId: filtros.clienteId });
  }

  if (filtros.mes) {
    query.andWhere("strftime('%m', estadia.dataHoraCheckIn) = :mes", {
      mes: String(filtros.mes).padStart(2, "0"),
    });
  }

  if (filtros.ano) {
    query.andWhere("strftime('%Y', estadia.dataHoraCheckIn) = :ano", { ano: String(filtros.ano) });
  }

  let estadias = await query.getMany();

  // Total arrecadado (somente estadias finalizadas)
  let total = estadias
    .filter((e) => e.valorTotal)
    .reduce((acc, e) => acc + e.valorTotal, 0);

  return {
    filtros,
    quantidade: estadias.length,
    totalArrecadado: total,
    estadias,
  };
};

module.exports = { gerarRelatorio };
