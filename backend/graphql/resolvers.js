const {
  GraphQLObjectType,
  GraphQLList,
  GraphQLID,
  GraphQLString,
} = require("graphql");

const { User, File } = require("../db/models");
const { UserType, FileType } = require("./types");

const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    users: {
      type: new GraphQLList(UserType),
      resolve: () => User.findAll(),
    },

    files: {
      type: new GraphQLList(FileType),
      resolve: () => File.findAll(),
    },

    user: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: (_, args) => User.findByPk(args.id),
    },
  },
});


const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    createUser: {
      type: UserType,
      args: {
        name: { type: GraphQLString },
        email: { type: GraphQLString },
      },
      resolve: (_, args) => User.create(args),
    },

    createFile: {
      type: FileType,
      args: {
        filename: { type: GraphQLString },
        path: { type: GraphQLString },
        userId: { type: GraphQLID },
      },
      resolve: async (_, args) => {
        return File.create({
          filename: args.filename,
          path: args.path,
          UserId: args.userId,
        });
      },
    },

    deleteFile: {
      type: GraphQLString,
      args: {
        id: { type: GraphQLID },
      },
      resolve: async (_, { id }) => {
        await File.destroy({ where: { id } });
        return "File deleted";
      },
    },
  },
});

module.exports = { RootQuery, Mutation };