const { authService, userService, postService } = require('./services')

const { AuthController } = require('../../http/controllers/auth-controller')
const { UserController } = require('../../http/controllers/user-controller')
const { PostController } = require('../../http/controllers/post-controller')

module.exports = {
  authController: new AuthController(
    authService
  ),

  userController: new UserController(
    userService
  ),

  postController: new PostController(
    postService
  )
}
