const { Router } = require('express')

const { rateLimiter } = require('../middlewares/rate-limiter')
const {verifyToken } = require('../middlewares/auth')

const { postController } = require('../controllers')

const routes = new Router()

routes.post(
  '/{:reference_post}',
  rateLimiter('post_write', 20),
  verifyToken, postController.store
)

routes.get(
  '/{:id}',
 rateLimiter('post_feed', 300),
  verifyToken,
  postController.index
)

routes.get(
  '/:id/comments',
  rateLimiter('post_feed', 200),
  verifyToken,
  postController.comments
)

routes.put(
  '/:id',
  rateLimiter('post_write', 20),
  verifyToken,
  postController.update
)
routes.delete(
  '/:id',
  rateLimiter('post_write', 10),
  verifyToken, postController.remove
)

routes.patch(
  '/:id/like',
  rateLimiter('post_interaction', 120),
  verifyToken,
  postController.toggleLike
)

module.exports = routes
