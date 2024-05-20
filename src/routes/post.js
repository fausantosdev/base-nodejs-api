const { Router } = require('express')

const { PostController } = require('../app/http/controllers/post/post-controller')
const { CommentController } = require('../app/http/controllers/post/comment-controller')

const {verifyToken } = require('../app/http/middlewares/auth')

const routes = new Router()

const postController = new PostController()
const commentController = new CommentController()

routes.post('/', verifyToken, postController.store)
routes.get('/:id?', verifyToken, postController.index)
routes.put('/:id', verifyToken, postController.update)
routes.delete('/:id', verifyToken, postController.remove)

routes.post('/:id/comment', verifyToken, commentController.store)

module.exports = routes