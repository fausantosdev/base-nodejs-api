const Yup = require('yup')

const { convertErrorCode } = require('../../shared/utils/functions')

class PostController {
    #postService
    #postReactionService

    constructor (postService, postReactionService, fileService) {
        this.#postService = postService
        this.#postReactionService = postReactionService
    }

    index = async (req, res) => {
        const { id } = req.params
        const { user } = req

        let result = null

        try {
            id ?
                result = await this.#postService.readOne({ id }) :
                result = await this.#postService.read(user.id)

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

    comments = async (req, res) => {
      const { id } = req.params

      try {
        const result = await this.#postService.fetchComments(id)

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
        const schema = Yup.object().shape({
            content: Yup.string().min(10, 'Texto muito curto, precisa ter no mínimo 10 caracteres').required('O conteúdo é obrigatório'),
            file_id: Yup.number().required('Pelo menos uma imagem deve ser selecionada')
          })

        try {
            await schema.validate(req.body, { abortEarly: false })

            const { content, file_id } = req.body
            const { reference_post } = req.params

            const result = await this.#postService.create({
                user_id: req.user.id,
                content,
                file_id,
                reference_post
            })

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
        const schema = Yup.object().shape({
            content: Yup.string().min(10, 'Texto muito curto, precisa ter no mínimo 10 caracteres').required('O conteúdo é obrigatório')
        })

        const { id } = req.params

        try {
            await schema.validate(req.body, { abortEarly: false })

            const { content } = req.body

            const result = await this.#postService.update(
                { content },
                {
                    id,
                    user_id: req.user.id
                }
            )

            return res.status(200).json({
                status: true,
                data: result,
                message: 'Post atualizado com sucesso'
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

    toggleLike = async (req, res) =>{
      const { id } = req.params

      try {
        const result = await this.#postReactionService.like({
          user_id: req.user.id,
          post_id: id
        })

        return res.status(200).json({
          status: true,
          data: { id, result },
          message: ''
        })

      } catch (error) {
        return res.status(500).json({
          status: false,
          data: null,
          message: error.message
        })
      }
    }

    remove = async (req, res) => {
        const id = req.params.id

        try {
            const result = await this.#postService.delete({
              id,
              user_id: req.user.id
            })

            return res.status(200).json({
                status: true,
                data: null,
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
}

module.exports = { PostController }
