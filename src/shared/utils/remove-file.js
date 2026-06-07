const path = require('node:path')
const fs = require('node:fs/promises')

const { AppError } = require('../utils/app-error')

async function removeFile(fileName, folder = 'uploads') {
  try {

    const filePath = path.resolve(__dirname, '..', '..', '..', 'storage', folder, fileName)

    if(await fileExists(filePath)) {
      await fs.unlink(filePath)
    }
  } catch (error) {
    throw new AppError(`Error deleting file: ${error.message}`, 500)
  }
}

async function fileExists(path) {
  try {
    await fs.stat(path)
    return true
  } catch {
    return false
  }
}

module.exports = { removeFile }
