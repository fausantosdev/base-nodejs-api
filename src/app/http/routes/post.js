const { Router } = require('express')

const { PostController } = require('../controllers/post-controller')

const {verifyToken } = require('../middlewares/auth')

const routes = new Router()

const postController = new PostController()

routes.post('/:reference_post?', verifyToken, postController.store)
routes.get('/:id?', verifyToken, postController.index)
routes.put('/:id', verifyToken, postController.update)
routes.delete('/:id', verifyToken, postController.remove)

module.exports = routes
