const Yup = require('yup')

const { convertErrorCode } = require('../../shared/utils/functions')

const ChatService = require('../services/ChatService')

class ChatController {
    async index(req, res) {
        const { id } = req.params

        let result = null

        try {
            id ?
                result = await ChatService.readOne({ id }) :
                result = await ChatService.read() 

            return res.status(200).json({
                status: true,
                data: result,
                message: ''
            })      
        } catch (error) {
            return res.status(error.code || 500).json({
                status: false,
                data: null,
                message: error.message,
                stack: error.stack
            })
        }
    }
}

module.exports = new ChatController()