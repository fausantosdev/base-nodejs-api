const { Router } = require('express')

const { verifyToken, checkUserOrIsAdmin } = require('../middlewares/auth')
const { uploadSingle } = require('../middlewares/upload-single')

const { userController } = require('../controllers')

const routes = new Router()

routes.post('/', userController.store)
routes.get('/:username?', verifyToken, userController.index)
routes.get('/profile/me', checkUserOrIsAdmin, userController.profile)
routes.put('/', checkUserOrIsAdmin, userController.update)
routes.patch(
    '/',
    [
      checkUserOrIsAdmin,
      uploadSingle('avatar')
    ],
    userController.updateAvatar
  )
routes.delete('/', checkUserOrIsAdmin, userController.remove)

module.exports = routes
