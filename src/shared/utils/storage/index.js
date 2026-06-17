const uploadConfig = require('../../../config/upload')

const { LocalStorageProvider } = require('./local-storage-provider')
const { S3StorageProvider } = require('./s3-storage-provider')

function StorageProviderFactory() {
  if (uploadConfig.driver === 's3') {
    return new S3StorageProvider()
  }

  return new LocalStorageProvider()
}

module.exports = { StorageProviderFactory }
