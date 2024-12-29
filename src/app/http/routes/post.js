const { Router } = require('express')

const {verifyToken } = require('../middlewares/auth')

const { PostRepository } = require('../../../data/sequelize/repositories/post-repository')
const { PostService } = require('../../services/post/post-service')
const { PostController } = require('../controllers/post-controller')

const postRepository = new PostRepository()
const postService = new PostService(postRepository)
const postController = new PostController(postService)

const routes = new Router()

routes.post('/:reference_post?', verifyToken, postController.store)
routes.get('/:id?', verifyToken, postController.index)
routes.put('/:id', verifyToken, postController.update)
routes.delete('/:id', verifyToken, postController.remove)

module.exports = routes
