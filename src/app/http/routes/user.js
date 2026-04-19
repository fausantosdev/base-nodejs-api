const { Router } = require('express')
const multer = require('multer')

const upload = multer(require('../../../config/multer'))

const { verifyToken, checkUserOrIsAdmin } = require('../middlewares/auth')

const { userController } = require('../controllers')

const routes = new Router()

routes.post('/', userController.store)
routes.get('/:username?', verifyToken, userController.index)
routes.get('/profile/me', checkUserOrIsAdmin, userController.profile)
routes.put('/:id', checkUserOrIsAdmin, userController.update)
routes.patch(
    '/:id',
    [
      checkUserOrIsAdmin,
      upload.single('avatar')
    ],
    userController.updateAvatar
  )
routes.delete('/:id', checkUserOrIsAdmin, userController.remove)

module.exports = routes
