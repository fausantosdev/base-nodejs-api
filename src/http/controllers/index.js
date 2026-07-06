const { authService, userService, postService, postReactionService, fileService } = require('../../services')

const { AuthController } = require('./auth-controller')
const { UserController } = require('./user-controller')
const { PostController } = require('./post-controller')
const { FileController } = require('./file-controller')

module.exports = {
  authController: new AuthController(
    authService
  ),

  userController: new UserController(
    userService
  ),

  postController: new PostController(
    postService,
    postReactionService
  ),

  fileController: new FileController(
    fileService
  )
}
