const { Router } = require('express')

const { rateLimiter } = require('../middlewares/rate-limiter')
const { verifyToken, isAdmin } = require('../middlewares/auth')
const { uploadSingle } = require('../middlewares/upload-single')

const { fileController } = require('../controllers')

const routes = new Router()

routes.post(
  '/',
  [
    rateLimiter('file_upload', 30),
    verifyToken,
    uploadSingle('file')
  ],
  fileController.store
)

routes.get(
  '/{:id}',
  rateLimiter('file_read', 200),
  verifyToken,
  fileController.index
)

routes.delete(
  '/:id',
  rateLimiter('file_delete', 20),
  verifyToken,
  fileController.delete
)

routes.delete(
  '/pending/delete',
  rateLimiter('file_cleanup', 5),
  isAdmin,
  fileController.deletePending
)

module.exports = routes
