const Sequelize = require('sequelize')

const dbConfig = require('../../config/sequelize')

const User = require('../../app/models/User')

class Database {
  #connection

  constructor() {
    this.#connection = new Sequelize(dbConfig.development)
    this.#loadModels()
  }

  init() {
    return this.#connection.authenticate()
  }

  #loadModels() {
    User.init(this.#connection)
  }
}

module.exports = { Database: new Database() }
