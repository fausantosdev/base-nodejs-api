const { S3Client,
        PutObjectCommand,
        DeleteObjectCommand } = require('@aws-sdk/client-s3')

const fs = require('fs')
const path = require('path')

const { AppError } = require('../app-error')
const uploadConfig = require('../../../config/upload')

class S3StorageProvider {
  #client = new S3Client({
    region: uploadConfig.aws.region
  })

  async saveFile(file, folder = null) {
    try {
      const filePath = path.resolve(uploadConfig.tmpFolder, file)

      const stream = fs.createReadStream(filePath)

      const key = folder ? `${folder}/${file}` : file

      await this.#client.send(
        new PutObjectCommand({
          Bucket: uploadConfig.aws.bucket,
          Key: key,
          Body: stream
        })
      )

      await fs.promises.unlink(filePath)

      return file

    } catch (error) {
      throw new AppError(`Error uploading file: ${error.message}`, 500)
    }
  }

  async deleteFile(file, folder = null) {
    try {
      const key = folder ? `${folder}/${file}` : file

      await this.#client.send(
        new DeleteObjectCommand({
          Bucket: uploadConfig.aws.bucket,
          Key: key
        })
      )
    } catch (error) {
      throw new AppError(`Error deleting file: ${error.message}`, 500)
    }
  }
}

module.exports = { S3StorageProvider }
