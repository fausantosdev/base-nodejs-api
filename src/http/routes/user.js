const { Router } = require('express')

const { verifyToken } = require('../middlewares/auth')

const { userController } = require('../controllers')

const routes = new Router()

routes.post('/', userController.store)
routes.get('/{:username}', verifyToken, userController.index)
routes.get('/profile/me', verifyToken, userController.profile)
routes.put('/', verifyToken, userController.update)
routes.patch('/', verifyToken, userController.updateAvatar)
routes.delete('/', verifyToken, userController.remove)

module.exports = routes
