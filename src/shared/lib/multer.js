const multer = require('multer')
const crypto = require('crypto')

const { toSlug } = require('../utils/functions')
const { AppError } = require('../utils/app-error')

const uploadConfig = require('../../config/upload')

module.exports = {
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadConfig.tmpFolder)
    },
    filename: (req, file, cb) => {
      crypto.randomBytes(16, (err, hash) => {
        if(err) return cb(new AppError(err.message, 400))

        const filename = `${hash.toString('hex')}-${toSlug(file.originalname)}`

        cb(null, filename)
      })
    }
  }),

  limits: {
    fileSize: 2 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    const allowedMimes = [ 'image/webp', 'image/jpeg', 'image/pjpeg', 'image/png' ]

    if(allowedMimes.includes(file.mimetype)){
      cb(null, true)
    }else{
      cb(new AppError('Formato de arquivo inválido', 400))
    }
  }
}
