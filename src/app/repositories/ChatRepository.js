const Chat = require('../models/Chat')

class ChatRepository {
  #chat

  constructor () {
    this.#chat = Chat
  }

  async read (where = {}) {
    const chat = where ? 
      await this.#chat.findAll({ where }) :
      await this.#chat.findAll()

    if (!chat) return false

    return chat
  }

  async readOne (where) {
    const chat = await this.#chat.findOne({ where })
    
    if (!chat) return false

    return chat
  }
}

module.exports = new ChatRepository()