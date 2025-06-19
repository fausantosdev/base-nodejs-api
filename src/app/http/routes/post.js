const { Router } = require('express')

const {verifyToken } = require('../middlewares/auth')

const { postController } = require('../di/controllers')

const routes = new Router()

routes.post('/:reference_post?', verifyToken, postController.store)
routes.get('/:id?', verifyToken, postController.index)
routes.put('/:id', verifyToken, postController.update)
routes.delete('/:id', verifyToken, postController.remove)

module.exports = routes
