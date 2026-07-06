const { Router } = require('express')

const { rateLimiter } = require('../middlewares/rate-limiter')
const { verifyToken } = require('../middlewares/auth')

const { authController } = require('../controllers')

const routes = new Router()

routes.post('/sign-up', authController.signUp)
routes.post('/sign-in', rateLimiter('app', 10), authController.signIn)
routes.post('/forgot-password', rateLimiter('app', 5), authController.forgotPassword)
routes.post('/reset-password', authController.resetPassword)
routes.post('/token-refresh', rateLimiter('app', 60), verifyToken, authController.tokenRefresh)
routes.post('/logout', verifyToken, authController.logout)

module.exports = routes
