// Exemplo de "banco de dados" em memória
let estadias = [];

// Função auxiliar para calcular diferença de datas em dias
function calcularDias(entrada, saida) {
  const dataEntrada = new Date(entrada);
  const dataSaida = new Date(saida);
  const diffTempo = dataSaida - dataEntrada;
  return Math.ceil(diffTempo / (1000 * 60 * 60 * 24)); // converter ms -> dias
}

// Listar todas as estadias
exports.listar = (req, res) => {
  res.status(200).json(estadias);
};

// Buscar estadia por ID
exports.buscar = (req, res) => {
  const { id } = req.params;
  const estadia = estadias.find(e => e.id == id);

  if (!estadia) {
    return res.status(404).json({ mensagem: "Estadia não encontrada" });
  }

  res.status(200).json(estadia);
};

// Criar nova estadia (check-in)
exports.criar = (req, res) => {
  const { cliente, quarto, valorDiaria, dataEntrada } = req.body;

  if (!cliente || !quarto || !valorDiaria || !dataEntrada) {
    return res.status(400).json({ mensagem: "Campos obrigatórios não informados" });
  }

  const novaEstadia = {
    id: estadias.length + 1,
    cliente,
    quarto,
    valorDiaria,
    dataEntrada,
    dataSaida: null,
    valorTotal: null,
  };

  estadias.push(novaEstadia);
  res.status(201).json({ mensagem: "Check-in realizado com sucesso", estadia: novaEstadia });
};

// Atualizar dados da estadia (antes do checkout)
exports.atualizar = (req, res) => {
  const { id } = req.params;
  const { cliente, quarto, valorDiaria } = req.body;

  const estadia = estadias.find(e => e.id == id);
  if (!estadia) {
    return res.status(404).json({ mensagem: "Estadia não encontrada" });
  }

  estadia.cliente = cliente || estadia.cliente;
  estadia.quarto = quarto || estadia.quarto;
  estadia.valorDiaria = valorDiaria || estadia.valorDiaria;

  res.status(200).json({ mensagem: "Estadia atualizada com sucesso", estadia });
};

// Check-out (finaliza a estadia e calcula o valor total)
exports.checkOut = (req, res) => {
  const { id } = req.params;
  const estadia = estadias.find(e => e.id == id);

  if (!estadia) {
    return res.status(404).json({ mensagem: "Estadia não encontrada" });
  }

  if (estadia.dataSaida) {
    return res.status(400).json({ mensagem: "Check-out já foi realizado" });
  }

  const dataSaida = new Date();
  const dias = calcularDias(estadia.dataEntrada, dataSaida);
  const valorTotal = dias * estadia.valorDiaria;

  estadia.dataSaida = dataSaida.toISOString();
  estadia.valorTotal = valorTotal;

  res.status(200).json({
    mensagem: "Check-out realizado com sucesso",
    estadia,
  });
};

// Remover estadia
exports.remover = (req, res) => {
  const { id } = req.params;
  const index = estadias.findIndex(e => e.id == id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Estadia não encontrada" });
  }

  estadias.splice(index, 1);
  res.status(200).json({ mensagem: "Estadia removida com sucesso" });
};
