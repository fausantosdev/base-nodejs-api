const { File } = require('../models/file')

class FileRepository {
  #file

  constructor() {
    this.#file = File
  }

  create = async ({
    user_id,
    post_id = null,
    name,
    mime_type,
    size,
    status
  }) => {
    const file = await this.#file.create({
      user_id,
      post_id,
      name,
      mime_type,
      size,
      status
    })

    return file
  }

  read = async (where = null) => {
    const files = where
      ? await this.#file.findAll({
          where,
          order: [['created_at', 'DESC']]
        })
      : await this.#file.findAll({
          order: [['created_at', 'DESC']]
        })

    return files
  }

  readOne = async (where) => {
    const file = await this.#file.findOne({
      where
    })

    if (!file) return false

    return file
  }

  update = async (data, where) => {
    const file = await this.#file.findOne({
      where
    })

    if (!file) return false

    return await file.update(data)
  }

  delete = async (where) => {
    const file = await this.#file.findOne({
      where
    })

    if (!file) return false

    return await file.destroy()
  }
}

module.exports = { FileRepository }
