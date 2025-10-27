let jwt = require("jsonwebtoken");
let JWT_SECRET = "segredo-super-seguro";

let autenticarToken = (req, res, next) => {
  let authHeader = req.headers["authorization"];
  let token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ erro: "Token não fornecido" });

  try {
    let usuario = jwt.verify(token, JWT_SECRET);
    req.usuario = usuario; // armazena dados do usuário logado
    next();
  } catch (err) {
    res.status(403).json({ erro: "Token inválido" });
  }
};

module.exports = { autenticarToken };
