const {
  GraphQLObjectType,
  GraphQLString,
  GraphQLID,
  GraphQLList,
} = require("graphql");

const { User, File } = require("../db/models");

const FileType = new GraphQLObjectType({
  name: "File",
  fields: () => ({
    id: { type: GraphQLID },
    filename: { type: GraphQLString },
    path: { type: GraphQLString },

    user: {
      type: UserType,
      resolve: (file) => file.getUser(),
    },
  }),
});

const UserType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    email: { type: GraphQLString },

    files: {
      type: new GraphQLList(FileType),
      resolve: (user) => user.getFiles(),
    },
  }),
});

module.exports = { UserType, FileType };