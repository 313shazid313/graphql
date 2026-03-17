const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const schema = require("./graphql/schema");
const { sequelize } = require("./db/models");

const app = express();

app.use("/graphql", createHandler({ schema }));

sequelize.sync().then(() => {
  console.log("DB connected");

  app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
  });
});