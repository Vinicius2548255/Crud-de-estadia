let { EntitySchema } = require("typeorm");

let Cliente = new EntitySchema({
  name: "Cliente",
  tableName: "clientes",
  columns: {
    id: {
      primary: true,
      type: "integer",
      generated: true,
    },
    nome: {
      type: "varchar",
      nullable: false,
    },
    cpf: {
      type: "varchar",
      unique: true,
      nullable: false,
    },
    telefone: {
      type: "varchar",
      nullable: false,
    },
    email: {
      type: "varchar",
      nullable: false,
    },
  },
});

module.exports = { Cliente };
