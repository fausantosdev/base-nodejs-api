const { Router } = require('express')

const { verifyToken } = require('../middlewares/auth')

const { authController } = require('../di/controllers')

const routes = new Router()

routes.post('/sign-up', authController.signUp)
routes.post('/sign-in', authController.signIn)
routes.post('/forgot-password', authController.forgotPassword)
routes.post('/reset-password', authController.resetPassword)
routes.post('/token-refresh', verifyToken, authController.tokenRefresh)
routes.post('/logout', verifyToken, authController.logout)

module.exports = routes
