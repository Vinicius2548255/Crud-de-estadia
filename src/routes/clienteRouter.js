let express = require("express");
let controller = require("../controller/clienteController");

let router = express.Router();

// Rotas
router.get("/", controller.listar);       // Listar todos
router.get("/:id", controller.buscar);    // Buscar um cliente por ID
router.post("/", controller.criar);       // Criar novo cliente
router.put("/:id", controller.atualizar); // Atualizar cliente existente
router.delete("/:id", controller.remover);// Remover cliente

module.exports = router;
