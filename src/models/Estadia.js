let { EntitySchema } = require("typeorm");

let Estadia = new EntitySchema({
  name: "Estadia",
  tableName: "estadias",
  columns: {
    id: {
      primary: true,
      type: "integer",
      generated: true,
    },
    dataHoraCheckIn: {
      type: "datetime",
      default: () => "CURRENT_TIMESTAMP",
    },
    dataHoraCheckOut: {
      type: "datetime",
      nullable: true,
    },
    numeroQuarto: {
      type: "integer",
      nullable: false,
    },
    valorDiaria: {
      type: "float",
      nullable: false,
    },
    valorTotal: {
      type: "float",
      nullable: true,
    },
  },
  relations: {
    cliente: {
      type: "many-to-one",
      target: "Cliente",
      joinColumn: true,
      eager: true,
      nullable: false,
    },
  },
});

module.exports = { Estadia };
