const CustomError = require('../../shared/utils/CustomError')
const ChatRepository = require('../repositories/ChatRepository')

class ChatService {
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
}

module.exports = new ChatService()