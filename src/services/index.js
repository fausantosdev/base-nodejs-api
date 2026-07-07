const { UserRepository } = require('../data/sequelize/repositories/user-repository')
const { PostRepository } = require('../data/sequelize/repositories/post-repository')
const { PostReactionRepository } = require('../data/sequelize/repositories/post-reaction-repository')
const { FileRepository } = require('../data/sequelize/repositories/file-repository')

const { AuthService } = require('./auth-service')
const { UserService } = require('./user-service')
const { PostService } = require('./post-service')
const { PostReactionService } = require('./post-reaction-service')
const { FileService } = require('./file-service')

module.exports = {
  authService: new AuthService(
    new UserRepository()
  ),

  userService: new UserService(
    new UserRepository(),
    new FileService(
      new FileRepository()
    )
  ),

  postService: new PostService(
    new PostRepository(),
    new FileService(
      new FileRepository()
    )
  ),

  postReactionService: new PostReactionService(
    new PostReactionRepository()
  ),

  fileService: new FileService(
    new FileRepository()
  )
}
