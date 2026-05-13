const { Router } = require('express')

const {verifyToken } = require('../middlewares/auth')

const { postController } = require('../controllers')

const routes = new Router()

routes.post('/:reference_post?', verifyToken, postController.store)
routes.get('/:id?', verifyToken, postController.index)
routes.get('/:id/comments', verifyToken, postController.comments)
routes.put('/:id', verifyToken, postController.update)
routes.delete('/:id', verifyToken, postController.remove)
routes.patch('/:id/like', verifyToken, postController.toggleLike)

module.exports = routes
