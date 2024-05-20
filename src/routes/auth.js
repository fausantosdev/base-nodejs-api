const { Router } = require('express')

const { AuthController } = require('../app/http/controllers/auth/auth-controller')

const { verifyToken } = require('../app/http/middlewares/auth')

const routes = new Router()

const authController = new AuthController()

routes.post('/sign-up', authController.signUp)
routes.post('/sign-in', authController.signIn)
routes.post('/forgot-password', authController.forgotPassword)
routes.post('/reset-password', authController.resetPassword)
routes.post('/token-refresh', verifyToken, authController.tokenRefresh)
routes.post('/logout', verifyToken, authController.logout)

module.exports = routes