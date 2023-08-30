const { Router } = require('express')

const AuthController = require('../controllers/AuthController')

const { verifyToken } = require('../middlewares/auth')

const routes = new Router()

routes.post('/sign-up', AuthController.signUp)
routes.post('/sign-in', AuthController.signIn)
routes.post('/forgot-password', AuthController.forgotPassword)
routes.post('/reset-password', AuthController.resetPassword)

routes.post('/logout', verifyToken, AuthController.logout)
routes.post('/token-refresh', verifyToken, AuthController.tokenRefresh)

module.exports = routes