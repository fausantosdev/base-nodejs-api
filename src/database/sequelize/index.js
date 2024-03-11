const Sequelize = require('sequelize')

const dbConfig = require('../../config/sequelize')

const User = require('../../app/models/User')
const Chat = require('../../app/models/Chat')
const Member = require('../../app/models/Member')

const models = [ User, Chat, Member ]

class Database {
  #connection

  constructor() {
    this.#connection = new Sequelize(dbConfig.development)
    this.#loadModels()
  }

  init() {
    return this.#connection.authenticate()
  }

  close() {
    this.#connection.close()
  }

  #loadModels() {
    models
      .map(model => model.init(this.#connection))
      .map(model => model.associate && model.associate(this.#connection.models))
  }
}

module.exports = { Database: new Database() }
