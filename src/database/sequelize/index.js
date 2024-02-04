const Sequelize = require('sequelize')

const dbConfig = require('../../config/sequelize')

const User = require('../../app/models/User')

class Database {
  #connection

  constructor() {
    this.#connection = new Sequelize(dbConfig.development)
  }

  init() {
    User.init(this.#connection)

    return this.#connection.authenticate()
  }
}

module.exports = { Database: new Database() }
