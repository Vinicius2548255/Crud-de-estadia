let { DataSource } = require("typeorm");
require("reflect-metadata");
let { Cliente } = require("../models/Cliente");

let AppDataSource = new DataSource({
  type: "sqlite",
  database: "database.sqlite",
  synchronize: true,
  entities: [Cliente],
});

module.exports = { AppDataSource };
