const path = require('node:path')
const fs = require('node:fs/promises')

const { AppError } = require('../utils/app-error')

async function removeFile(fileName, folder = 'uploads') {
  try {
    const filePath = path.resolve(__dirname, '..', '..', '..', 'tmp',  folder, fileName)
    await fs.unlink(filePath)
  } catch (error) {
    throw new AppError(`Error deleting file: ${error.message}`, 500)
  }
}

module.exports = { removeFile }
