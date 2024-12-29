const { UserRepository } = require('../../../data/sequelize/repositories/user-repository')
const { PostRepository } = require('../../../data/sequelize/repositories/post-repository')

const { AuthService } = require('../../services/auth/auth-service')
const { UserService } = require('../../services/user/user-service')
const { PostService } = require('../../services/post/post-service')

const { AuthController } = require('./auth-controller')
const { UserController } = require('./user-controller')
const { PostController } = require('./post-controller')

module.exports = {
  authController: new AuthController(new AuthService(new UserRepository())),
  userController: new UserController(new UserService(new UserRepository())),
  postController: new PostController(new PostService(new PostRepository()))
}
