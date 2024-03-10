const { Router } = require('express')

const ChatController = require('../controllers/ChatController')

const { verifyToken } = require('../middlewares/auth')

const routes = new Router()

routes.get('/:id?', verifyToken, ChatController.index)

module.exports = routes