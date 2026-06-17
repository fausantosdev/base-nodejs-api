const multer = require('multer')
const multerConfig = require('../../../shared/lib/multer')
const { AppError } = require('../../../shared/utils/app-error')

const upload = multer(multerConfig)

const uploadSingle = (field) => {
  return (req, res, next) => {
    upload.single(field)(req, res, (err) => {
      if (!err) return next()

      return next(new AppError(err.message, 400))

      return next(err)
    })
  }
}

module.exports = {
  uploadSingle
}
