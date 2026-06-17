const fs = require('fs/promises')
const path = require('path')

const { AppError } = require('../app-error')

const uploadConfig = require('../../../config/upload')

class LocalStorageProvider {
  async saveFile(file, folder = null) {
    try {
      const destination = folder
        ? path.resolve(uploadConfig.uploadsFolder, folder, file)
        : path.resolve(uploadConfig.uploadsFolder, file)

      await fs.rename(
        path.resolve(uploadConfig.tmpFolder, file),
        destination
      )

      return file
    } catch (error) {
      throw new AppError(`Error uploading file: ${error.message}`, 500)
    }
  }

  async deleteFile(file, folder = null) {
    try {
      const filePath = folder
        ? path.resolve(uploadConfig.uploadsFolder, folder, file)
        : path.resolve(uploadConfig.uploadsFolder, file)

      if(await this.fileExists(filePath)) {
        await fs.unlink(filePath)
      }
    } catch (error) {
      throw new AppError(`Error deleting file: ${error.message}`, 500)
    }
  }

  async fileExists(path) {
    try {
      await fs.stat(path)
      return true
    } catch {
      return false
    }
  }
}

module.exports = { LocalStorageProvider }
