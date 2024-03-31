const CustomError = require('../../shared/utils/CustomError')
const ChatRepository = require('../repositories/ChatRepository')

class ChatService {
    async create({ creatorId, name, type, usersIds = []}) {
        usersIds.push(creatorId)
        
        console.log(usersIds)

        const result = await ChatRepository.create({
            user_id: creatorId,
            name,
            type
        })

        return result
    }

    async read (where) {
        const result = await ChatRepository.read(where)
        
        if ( !result ) throw new CustomError('Chat não encontrado')

        return result
    }

    async readOne (where) {
        const result = await ChatRepository.readOne(where)

        if ( !result ) throw new CustomError('Chat não encontrado')

        return result
    }

    async update (data, where) {
        if ( Object.keys(data).length === 0 ) throw new CustomError('Nenhum dado enviado', 400)

        const result = await ChatRepository.update(data, where)

        if (!result) throw new CustomError('Chat não encontrado') 

        return result
    }

    async delete (where) {
        const result = await ChatRepository.delete(where)
        
        if (!result) throw new CustomError('Chat não encontrado')

        return true
    }
}

module.exports = new ChatService()