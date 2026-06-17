const { resolve } = require('path')

module.exports = {
  driver: process.env.STORAGE_DRIVER || 'local',

  tmpFolder: resolve(__dirname, '..', '..', 'storage', 'tmp'),

  uploadsFolder: resolve(__dirname, '..', '..', 'storage', 'uploads'),

  aws: {
    bucket: process.env.AWS_BUCKET_NAME || '',
    region: process.env.AWS_REGION || '',
  }
}
