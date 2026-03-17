const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
});

const File = sequelize.define("File", {
  filename: DataTypes.STRING,
  path: DataTypes.STRING,
});

// Relations
User.hasMany(File);
File.belongsTo(User);

module.exports = { sequelize, User, File };