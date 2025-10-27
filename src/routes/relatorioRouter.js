let express = require("express");
let controller = require("../controller/relatorioController");

let router = express.Router();

// Exemplo: /relatorios/estadias?clienteId=1&mes=10&ano=2025
router.get("/estadias", controller.gerar);

module.exports = router;
