const Yup = require('yup')

const { convertErrorCode } = require('../../../shared/utils/functions')

class FileController {
  #fileService

  constructor(fileService) {
    this.#fileService = fileService
  }

  index = async (req, res) => {
    const { id } = req.params
    const { user } = req

    let result = null

    try {
      id
        ? result = await this.#fileService.readOne({
            id,
            user_id: user.id
          })
        : result = await this.#fileService.read(user.id)

      return res.status(200).json({
        status: true,
        data: result,
        message: ''
      })
    } catch (error) {
      return res.status(error.code || 500).json({
        status: false,
        data: null,
        message: error.message
      })
    }
  }

  store = async (req, res) => {
    try {
      const result = await this.#fileService.create({
        user_id: req.user.id,
        name: req.file.filename,
        mime_type: req.file.mimetype,
        size: req.file.size,
        status: 'pending'
      })

      return res.status(201).json({
        status: true,
        data: result,
        message: 'Arquivo enviado com sucesso'
      })

    } catch (error) {
      return res.status(error.code || 500).json({
        status: false,
        data: null,
        message: error.message
      })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    const { user } = req

    try {
      await this.#fileService.delete({
        id,
        user_id: user.id
      })

      return res.status(200).json({
        status: true,
        data: null,
        message: 'Arquivo deletado com sucesso'
      })
    } catch (error) {
      return res.status(error.code || 500).json({
        status: false,
        data: null,
        message: error.message
      })
    }
  }

  deletePending = async (req, res) => {
    try {
      await this.#fileService.cleanupPendingFiles()

      return res.status(200).json({
        status: true,
        data: null,
        message: 'Arquivo deletado com sucesso'
      })
    } catch (error) {
      return res.status(error.code || 500).json({
        status: false,
        data: null,
        message: error.message
      })
    }
  }
}

module.exports = { FileController }
