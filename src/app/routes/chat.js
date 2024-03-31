const { Router } = require('express')

const ChatController = require('../controllers/ChatController')

const { verifyToken } = require('../middlewares/auth')

const routes = new Router()

routes.post('/', verifyToken, ChatController.store)
routes.get('/:id?', verifyToken, ChatController.index)
routes.put('/:id', verifyToken, ChatController.update)
routes.delete('/:id', verifyToken, ChatController.remove)

module.exports = routes