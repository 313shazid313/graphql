const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("test", "postgres", "shazid313", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

module.exports = sequelize;
