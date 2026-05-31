const { Router } = require('express')
const multer = require('multer')

const upload = multer(require('../../../config/multer'))

const { rateLimiter } = require('../middlewares/rate-limiter')
const { verifyToken } = require('../middlewares/auth')

const { fileController } = require('../controllers')

const routes = new Router()

routes.post(
  '/',
  [
    rateLimiter('file_upload', 30),
    verifyToken,
    upload.single('file')
  ],
  verifyToken,
  fileController.store
)

routes.get(
  '/:id?',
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

module.exports = routes
