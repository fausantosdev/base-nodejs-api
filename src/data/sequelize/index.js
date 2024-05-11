const Sequelize = require('sequelize')

const logger = require('../../shared/lib/logger')

const dbConfig = require('../../config/sequelize')

const { User } = require('./models/user')
const { Chat } = require('./models/chat')
const { Member } = require('./models/member')
const { Message } = require('./models/message')
const { Post } = require('./models/post')

const models = [ User, Chat, Member, Message, Post ]

class Database {
  #connection

  constructor() {
    this.#connection = new Sequelize(dbConfig.development)
    this.#loadModels()
  }

  async init() {
    try {
      await this.#connection.authenticate()
      logger.info(`~ database connection has been established successfully`)
      return true
    } catch (error) {
      logger.error(`x database connection error: ${error}`)
      return false
    }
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
