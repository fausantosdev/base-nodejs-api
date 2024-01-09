const Sequelize = require('sequelize')

const logger = require('../shared/utils/logger')

const dbConfig = require('../config/database')

const User = require('../app/models/User')

class Database {
  static init() {
    const sequelize = new Sequelize(dbConfig.development)

    User.init(sequelize)

    return sequelize.authenticate()
  }
}

module.exports = { Database }
