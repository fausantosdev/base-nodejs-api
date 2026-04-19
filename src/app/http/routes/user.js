const { Router } = require('express')
const multer = require('multer')

const upload = multer(require('../../../config/multer'))

const { checkUserOrIsAdmin } = require('../middlewares/auth')

const { userController } = require('../controllers')

const routes = new Router()

routes.post('/', userController.store)
routes.get('/:username?', checkUserOrIsAdmin, userController.index)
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
