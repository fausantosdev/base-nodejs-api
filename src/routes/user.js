const { Router } = require('express')

const { UserController } = require('../app/http/controllers/user/user-controller')

const { checkUserOrIsAdmin } = require('../app/http/middlewares/auth')

const routes = new Router()

const userController = new UserController()

routes.post('/', userController.store)

routes.get('/:id?', checkUserOrIsAdmin, userController.index)
routes.put('/:id', checkUserOrIsAdmin, userController.update)
routes.delete('/:id', checkUserOrIsAdmin, userController.remove)

module.exports = routes