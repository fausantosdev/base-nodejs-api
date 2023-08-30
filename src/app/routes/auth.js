const { Router } = require('express')

const UserController = require('../controllers/UserController')
const AuthController = require('../controllers/AuthController')

const { verifyToken } = require('../middlewares/auth')

const routes = new Router()

routes.post('/register', UserController.store)
routes.post('/sign-in', AuthController.signIn)
routes.post('/forgot-password', AuthController.forgotPassword)
routes.post('/reset-password', AuthController.resetPassword)

routes.post('/logout', verifyToken, AuthController.logout)
routes.post('/token-refresh', verifyToken, AuthController.tokenRefresh)

module.exports = routes