const { UserRepository } = require('../../../data/sequelize/repositories/user-repository')
const { PostRepository } = require('../../../data/sequelize/repositories/post-repository')

const { AuthService } = require('../../services/auth/auth-service')
const { UserService } = require('../../services/user/user-service')
const { PostService } = require('../../services/post/post-service')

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
