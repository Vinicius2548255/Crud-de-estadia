let express = require("express");
let controller = require("../controller/estadiaController");

let router = express.Router();

router.get("/", controller.listar);
router.get("/:id", controller.buscar);
router.post("/", controller.criar);
router.put("/:id", controller.atualizar);
router.post("/:id/checkout", controller.checkOut); // rota especial de check-out
router.delete("/:id", controller.remover);

module.exports = router;
