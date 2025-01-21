const Sequelize = require('sequelize')

const logger = require('../../shared/lib/logger')

const dbConfig = require('../../config/sequelize')
const { returnsBbSettings } = require('../../shared/utils/functions')

const { User } = require('./models/user')
const { Chat } = require('./models/chat')
const { Member } = require('./models/member')
const { Message } = require('./models/message')
const { Post } = require('./models/post')

const models = [ User, Chat, Member, Message, Post ]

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
    console.log('closing connection')
    this.#connection.close()
  }

  #loadModels() {
    models
      .map(model => model.init(this.#connection))
      .map(model => model.associate && model.associate(this.#connection.models))
  }
}

module.exports = { Database: new Database() }
