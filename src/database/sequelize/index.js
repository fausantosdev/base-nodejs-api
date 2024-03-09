const Sequelize = require('sequelize')

const dbConfig = require('../../config/sequelize')

const User = require('../../app/models/User')
const Chat = require('../../app/models/Chat')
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
    User.init(this.#connection)
    Chat.init(this.#connection)
  }
}

module.exports = { Database: new Database() }
