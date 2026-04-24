const { authService, userService, postService, postReactionService } = require('../../services/index')

const { AuthController } = require('./auth-controller')
const { UserController } = require('./user-controller')
const { PostController } = require('./post-controller')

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
  )
}
