const Yup = require('yup')

//const formidableErrors = formidable.errors

const { convertErrorCode } = require('../../shared/utils/functions')
const { removeFile } = require('../../shared/utils/remove-file')

class UserController {
  #userService

  constructor (userService) {
    this.#userService = userService
  }

  index = async (req, res) => {
    const { username } = req.params

    let result = null

    try {
      username ?
        result = await this.#userService.readOne({ username }) :
        result = await this.#userService.read()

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

  profile = async (req, res) => {
    const { user } = req

    try {
      const result = await this.#userService.getUser(user.id)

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
      const schema = Yup.object().shape({
        name: Yup.string().required('Nome é obrigatório'),
        username: Yup.string().required('Username é obrigatório'),
        email: Yup.string().email().required('E-mail é obrigatório'),
        password: Yup.string().min(8, 'Sua senha precisa ter no mínimo oito caracteres').max(100).required('Senha é obrigatória')
      })

      await schema.validate(req.body, { abortEarly: false })

      const result = await this.#userService.create(req.body)

      return res.status(201).json({
        status: true,
        data: result,
        message: 'Usuário criado com sucesso'
      })

    } catch (error) {
      const err = {
        code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
        message: error instanceof Yup.ValidationError ? error.errors : error.message
      }

      return res.status(err.code).json({
        status: false,
        data: null,
        message: err.message
      })
    }
  }

  update = async (req, res) =>{
    const { user } = req

    try {
      if (req.body.password) {
        const schema = Yup.object().shape({
          password: Yup.string()
            .min(8, 'Sua senha precisa ter no mínimo oito caracteres')
            .max(100, 'Oops! Você exagerou um pouco, tente refazer sua senha com no máximo cem caracteres')
        })

        await schema.validate(req.body, { abortEarly: false })
      }

      const result = await this.#userService.update(req.body, { id: user.id })

      return res.status(200).json({
        status: true,
        data: result,
        message: 'Usuário atualizado com sucesso'
      })

    } catch (error) {
      const err = {
        code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
        message: error instanceof Yup.ValidationError ? error.errors : error.message
      }

      return res.status(err.code).json({
        status: false,
        data: null,
        message: err.message
      })
    }
  }

  updateAvatar = async (req, res) =>{
    try {
      const { user } = req
      const { avatar } = req.body

      const result = await this.#userService.updateAvatar({
        userId: user.id, avatar })

      return res.status(200).json({
        status: true,
        data: result,
        message: 'Usuário atualizado com sucesso'
      })

    } catch (error) {
      const err = {
        code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
        message: error instanceof Yup.ValidationError ? error.errors : error.message
      }

      return res.status(err.code).json({
        status: false,
        data: null,
        message: err.message
      })
    }
  }

  remove = async (req, res) => {
    const { user } = req

    try {
      const result = await this.#userService.delete({ id: user.id })

      return res.status(200).json({
        status: result,
        data: null,
        message: result ? 'Conta removida com sucesso' : ''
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

module.exports = { UserController }
