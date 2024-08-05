const { Chat } = require('../../../data/sequelize/models/chat')
const { Member } = require('../../../data/sequelize/models/member')
const { User }= require('../../../data/sequelize/models/user')

class ChatRepository {
  #chat

  constructor () {
    this.#chat = Chat
  }

  create = async ({ creator, name, type }) => {
    const chat = await this.#chat.create({
      user_id: creator,
      name,
      type
    })

    return chat
  }

  read = async (where = {}) => {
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

  readOne = async (where) => {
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

  update = async (data, where) => {
    const chat = await this.#chat.findOne({ where })

    if (!chat) return false

    const updated = await chat.update(data)

    return updated
  }

  delete = async (where) => {
    const chat = await this.#chat.findOne({ where })

    if (!chat) return false

    const deleted = chat.destroy()

    return deleted
  }
}

module.exports = { ChatRepository }
