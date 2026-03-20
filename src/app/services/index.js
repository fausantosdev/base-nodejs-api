const { UserRepository } = require('../../data/sequelize/repositories/user-repository')
const { PostRepository } = require('../../data/sequelize/repositories/post-repository')

const { AuthService } = require('./auth-service')
const { UserService } = require('./user-service')
const { PostService } = require('./post-service')

module.exports = {
  authService: new AuthService(
    new UserRepository()
  ),

  userService: new UserService(
    new UserRepository()
  ),

  postService: new PostService(
    new PostRepository()
  )
}
