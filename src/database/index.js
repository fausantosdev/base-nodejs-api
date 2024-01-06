const Sequelize = require('sequelize')

const logger = require('../shared/utils/logger')

const dbConfig = require('../config/database')

const User = require('../app/models/User')

class Database {
  constructor() {
    this.init()
  }

  async init() {
    const sequelize = new Sequelize(dbConfig.development)

    User.init(sequelize)

    try {
      await sequelize.authenticate();
      logger.info('~ connection has been established successfully')
    } catch (error) {
      logger.error('x unable to connect to the database:', error)
    }
  }
}

module.exports = new Database()
