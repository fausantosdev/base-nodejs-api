const Yup = require('yup')

const { convertErrorCode } = require('../../../../shared/utils/functions')

const { ChatService } = require('../../../services/chat/chat-service')

class ChatController {
    #chatService

    constructor () {
        this.#chatService = new ChatService()
    }

    index = async (req, res) => {
        const { id } = req.params

        let result = null

        try {
            id ?
                result = await this.#chatService.readOne({ id }) :
                result = await this.#chatService.read() 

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

    getChatsByUser = async (req, res) => {
        const { id, chatId } = req.params

        let result = null
        
        try {
            chatId ?
                result = await this.#chatService.readOne({ id: chatId, user_id: id }) :
                result = await this.#chatService.read({ user_id: id })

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

    store = async (req, res) => {
        try {
            const schema = Yup.object().shape({
                name: Yup.string().min(2, 'O nome do chat precisa ter dois ou mais caracteres'),
                users: Yup.array().of(Yup.number().min(1)),
                type: Yup.string()
            })
    
            const { name, users, type } = await schema.validate(req.body, { abortEarly: false })

            const result = await this.#chatService.create({
                creatorId: req.user.id,
                name, 
                type, 
                usersIds: users
            })

            return res.status(201).json({
                status: true,
                data: result,
                message: 'Chat criado com sucesso'
            })

        } catch (error) {
            const err = {
                code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
                message: error instanceof Yup.ValidationError ? error.errors : error.message
            }

            return res.status(err.code).json({
                status: false,
                data: null,
                message: err.message
            })
        }
    }
  
    update = async (req, res) => {
        const { id } = req.params

        const schema = Yup.object().shape({
            name: Yup.string().min(2, 'O nome do chat precisa ter dois ou mais caracteres').optional(),
            type: Yup.string().optional()
        })

        try {
            await schema.validate(req.body, { abortEarly: false })

            const result = await this.#chatService.update(req.body, { id, user_id: req.user.id })

            return res.status(200).json({
                status: true,
                data: result,
                message: null
            })

        } catch (error) {
            const err = {
                code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
                message: error instanceof Yup.ValidationError ? error.errors : error.message
            }

            return res.status(err.code).json({
                status: false,
                data: null,
                message: err.message
            })
        }
    }

    remove = async (req, res) => {
        const id = req.params.id

        try {
            const result = await this.#chatService.delete({ id, user_id: req.user.id })
            
            return res.status(200).json({
                status: true,
                data: null,
                message: ''
            })

        } catch (error) {
            return res.status(error.code || 500).json({
                status: false,
                data: null,
                message: error.message
            })
        } 
    }
}

module.exports = { ChatController }