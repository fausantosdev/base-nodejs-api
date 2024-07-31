const { Router } = require('express')

const { ChatController } = require('../controllers/chat-controller')

const { verifyToken } = require('../middlewares/auth')

const routes = new Router()

const chatController = new ChatController()

routes.post('/', verifyToken, chatController.store)
routes.get('/:id?', verifyToken, chatController.index)
routes.put('/:id', verifyToken, chatController.update)
routes.delete('/:id', verifyToken, chatController.remove)

module.exports = routes
