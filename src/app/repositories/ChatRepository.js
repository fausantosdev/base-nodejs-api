const Chat = require('../models/Chat')
const Member = require('../models/Member')
const User = require('../models/User')

class ChatRepository {
  #chat

  constructor () {
    this.#chat = Chat
  }

  async create ({ creator, name, type }) {
    const chat = await this.#chat.create({
      user_id: creator,
      name,
      type
    })

    return chat
  }

  async read (where = {}) {
    const chat = where ? 
      await this.#chat.findAll({ 
        where,
        include: [
          { 
            model: Member,
            as: 'members',
            attributes: {
              exclude: [ 'chat_id', 'UserId', 'ChatId', 'createdAt', 'updatedAt' ]
            },
            include: [ 
              { 
                model: User,
                as: 'user',
                attributes: [ 'name' ]
              }
            ]
          }
        ]
      }) :
      await this.#chat.findAll()

    if (!chat) return false

    return chat
  }

  async readOne (where) {
    const chat = await this.#chat.findOne({ 
      where,
      include: [
        { 
          model: Member,
          as: 'members',
          attributes: {
            exclude: [ 'chat_id', 'UserId', 'ChatId', 'createdAt', 'updatedAt' ]
          },
          include: [ 
            { 
              model: User,
              as: 'user',
              attributes: [ 'name' ]
            }
          ]
        }
      ] 
    })
    
    if (!chat) return false

    return chat
  }

  async update (data, where) {
    const chat = await this.#chat.findOne({ where })

    if (!chat) return false

    const updated = await chat.update(data)

    return updated
  }

  async delete (where) {
    const chat = await this.#chat.findOne({ where })

    if (!chat) return false

    const deleted = chat.destroy()

    return deleted
}
}

module.exports = new ChatRepository()