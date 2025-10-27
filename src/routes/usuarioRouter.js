let express = require("express");
let controller = require("../controller/usuarioController");

let router = express.Router();

// Rota de cadastro
router.post("/registrar", controller.registrar);

// Rota de login
router.post("/login", controller.login);

module.exports = router;
