const Sequelize = require('sequelize')

const dbConfig = require('../../config/sequelize')

const User = require('../../app/models/User')

class Database {
  static init() {
    const sequelize = new Sequelize(dbConfig.development)

    User.init(sequelize)

    return sequelize.authenticate()
  }
}

module.exports = { Database }
