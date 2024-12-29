const { Router } = require('express')

const { checkUserOrIsAdmin } = require('../middlewares/auth')

const { UserRepository } = require('../../../data/sequelize/repositories/user-repository')
const { UserService } = require('../../services/user/user-service')
const { UserController } = require('../controllers/user-controller')

const userRepository = new UserRepository()
const userService = new UserService(userRepository)
const userController = new UserController(userService)

const routes = new Router()

routes.post('/', userController.store)
routes.get('/:id?', checkUserOrIsAdmin, userController.index)
routes.put('/:id', checkUserOrIsAdmin, userController.update)
routes.delete('/:id', checkUserOrIsAdmin, userController.remove)

module.exports = routes
