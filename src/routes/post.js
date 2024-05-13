const { Router } = require('express')

const { PostController } = require('../modules/post/post-controller')
const { CommentController } = require('../modules/post/comment-controller')

const {verifyToken } = require('../middlewares/auth')

const routes = new Router()

const postController = new PostController()
const commentController = new CommentController()

routes.post('/', verifyToken, postController.store)
routes.get('/:id?', verifyToken, postController.index)
routes.put('/:id', verifyToken, postController.update)
routes.delete('/:id', verifyToken, postController.remove)

routes.post('/:id/comment', verifyToken, commentController.store)

module.exports = routes