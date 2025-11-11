let express = require("express");
let controller = require("../controller/relatorioController");

let router = express.Router();

// Rota GET para gerar o relatório com filtros (cliente, mês, ano)
router.get("/", controller.gerar);

module.exports = router;
