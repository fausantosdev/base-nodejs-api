const CustomError = require('../../../shared/utils/app-error')

const { ChatRepository } = require('../../../data/sequelize/repositories/chat-repository')
const { MemberRepository } = require('../../../data/sequelize/repositories/member-repository')
const { UserRepository } = require('../../../data/sequelize/repositories/user-repository')

class ChatService {
    #chatRepository
    #memberRepository
    #userRepository
 
    constructor () {
        this.#chatRepository = new ChatRepository()
        this.#memberRepository = new MemberRepository()
        this.#userRepository = new UserRepository()
    }

    create = async ({ creatorId, name, type, usersIds = []}) => {
        usersIds.push(creatorId)

        const result = await this.#chatRepository.create({
            creator: creatorId,
            name,
            type
        })

        return result
    }

    read = async (where) => {
        const result = await this.#chatRepository.read(where)
        
        if ( !result ) throw new CustomError('Chat não encontrado')

        return result
    }

    readOne = async (where) => {
        const result = await this.#chatRepository.readOne(where)

        if ( !result ) throw new CustomError('Chat não encontrado')

        return result
    }

    update = async (data, where) => {
        if ( Object.keys(data).length === 0 ) throw new CustomError('Nenhum dado enviado', 400)

        const result = await this.#chatRepository.update(data, where)

        if (!result) throw new CustomError('Chat não encontrado') 

        return result
    }

    delete = async (where) => {
        const result = await this.#chatRepository.delete(where)
        
        if (!result) throw new CustomError('Chat não encontrado')

        return true
    }

    addMember = async ({ user_id, chat_id }) => {
        const userExists = await this.#userRepository.readOne({ id: user_id })

        if (!userExists) throw new CustomError('Usuário não encontrado')
        
        const result = await this.#chatRepository.readOne({ id: chat_id })

        if (!result) throw new CustomError('Chat não encontrado')

        //const addedMember = await this.#memberRepository.c({ user_id, chat_id })

        //console.log(addedMember)
    }
}

module.exports = { ChatService }