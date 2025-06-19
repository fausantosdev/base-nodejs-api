const { Router } = require('express')

const { checkUserOrIsAdmin } = require('../middlewares/auth')

const { userController } = require('../di/controllers')

const routes = new Router()

routes.post('/', userController.store)
routes.get('/:id?', checkUserOrIsAdmin, userController.index)
routes.put('/:id', checkUserOrIsAdmin, userController.update)
routes.delete('/:id', checkUserOrIsAdmin, userController.remove)

module.exports = routes
