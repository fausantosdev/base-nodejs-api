const Sequelize = require('sequelize')

const logger = require('../../shared/lib/logger')

const { returnsBbSettings } = require('../../shared/utils/functions')

const { User } = require('./models/user')
const { Post } = require('./models/post')
const { PostReaction } = require('./models/post_reaction')
const { File } = require('./models/file')

const models = [ User, Post, PostReaction, File ]

class Database {
  #connection

  constructor(teste) {
    this.#connection = new Sequelize(returnsBbSettings())
    this.#loadModels()
  }

  async init() {
    return this.#connection.authenticate()
  }

  close() {
    logger.info(`x closing database connection`)
    this.#connection.close()
  }

  #loadModels() {
    models
      .map(model => model.init(this.#connection))
      .map(model => model.associate && model.associate(this.#connection.models))
  }
}

module.exports = { Database: new Database() }
