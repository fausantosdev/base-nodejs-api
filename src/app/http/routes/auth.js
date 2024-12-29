const { Router } = require('express')

const { verifyToken } = require('../middlewares/auth')

const { UserRepository } = require('../../../data/sequelize/repositories/user-repository')
const { AuthService } = require('../../services/auth/auth-service')
const { AuthController } = require('../controllers/auth-controller')

const userRepository = new UserRepository()
const authService = new AuthService(userRepository)
const authController = new AuthController(authService)

const routes = new Router()

routes.post('/sign-up', authController.signUp)
routes.post('/sign-in', authController.signIn)
routes.post('/forgot-password', authController.forgotPassword)
routes.post('/reset-password', authController.resetPassword)
routes.post('/token-refresh', verifyToken, authController.tokenRefresh)
routes.post('/logout', verifyToken, authController.logout)

module.exports = routes
