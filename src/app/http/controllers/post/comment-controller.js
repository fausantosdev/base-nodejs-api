const Yup = require('yup')

const { convertErrorCode } = require('../../../../shared/utils/functions')

const { PostService } = require('../../../services/post/post-service')

class CommentController {
    #postService

    constructor () {
        this.#postService = new PostService()
    }

    store = async (req, res) => {   
        const { id } = req.params

        const schema = Yup.object().shape({
            content: Yup.string().min(1, 'Você não pode adicionar um comentário vazio').required('Comentário não pode ser vazio')
        })

        try {
            await schema.validate(req.body, { abortEarly: false })

            const { content } = req.body

            const result = await this.#postService.create({
                user_id: req.user.id,
                content,
                reference_post: id
            })

            return res.status(201).json({
                status: true,
                data: result,
                message: 'Comentário adicionado'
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
}

module.exports = { CommentController }