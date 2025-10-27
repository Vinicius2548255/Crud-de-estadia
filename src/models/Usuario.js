let { EntitySchema } = require("typeorm");

let Usuario = new EntitySchema({
  name: "Usuario",
  tableName: "usuarios",
  columns: {
    id: {
      primary: true,
      type: "integer",
      generated: true,
    },
    nomeCompleto: {
      type: "varchar",
      length: 100,
    },
    email: {
      type: "varchar",
      length: 100,
      unique: true,
    },
    senha: {
      type: "varchar",
      length: 255,
    },
  },
});

module.exports = { Usuario };
