const { AppError } = require('../shared/utils/app-error')
const { removeFile } = require('../shared/utils/remove-file')
const { StorageProviderFactory } = require('../shared/utils/storage')

class FileService {
  #fileRepository
  #storageProvider

  constructor(fileRepository) {
    this.#fileRepository = fileRepository
    this.#storageProvider = StorageProviderFactory()
  }

  create = async ({
    user_id,
    post_id = null,
    name,
    mime_type,
    size,
    status = 'pending'
  }) => {
    const filename = await this.#storageProvider.saveFile(name)

    const result = await this.#fileRepository.create({
      user_id,
      post_id,
      name: filename,
      mime_type,
      size,
      status
    })

    return {
      file_id: result.id,
      file_name: result.name
    }
  }

  read = async (user_id) => {
    const result = await this.#fileRepository.read({
      user_id
    })

    return result.map(file => ({
      ...file,
      file_url: `${process.env.STORAGE_URL}/${file.name}`
    }))
  }

  readOne = async (where) => {
    const result = await this.#fileRepository.readOne(where)

    if (!result) {
      throw new AppError('Arquivo não encontrado', 404)
    }

    return result
  }

  attachToPost = async ({
    file_id,
    post_id,
    user_id
  }) => {
    await this.findPendingFile({ file_id, user_id })

    const result = await this.#fileRepository.update(
      {
        post_id,
        status: 'attached'
      },
      {
        id: file_id
      }
    )

    return result
  }

  cleanupPendingFiles = async () => {
    const files = await this.#fileRepository.findPendingToCleanup()

    if (files.length === 0) return

    for (const file of files) {
      await removeFile(file.name)

      await this.#fileRepository.delete({
        id: file.id
      })
    }
  }

  delete = async (where) => {
    const file = await this.#fileRepository.readOne(where)

    if (!file) {
      throw new AppError('Arquivo não encontrado', 404)
    }

    await this.#storageProvider.deleteFile(file.name)

    await this.#fileRepository.delete(where)

    return true
  }

  findPendingFile = async ({ file_id, user_id }) => {
    const file = await this.#fileRepository.readOne({
      id: file_id,
      user_id,
      status: 'pending'
    })

    if (!file) {
      throw new AppError('Arquivo pendente não encontrado para este usuário', 404)
    }

    return file
  }
}

module.exports = { FileService }
