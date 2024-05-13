const { AppError } = require('../../shared/utils/app-error')
const { PostRepository } = require('../../data/sequelize/repositories/post-repository')

class PostService {
    #postRepository

    constructor () {
        this.#postRepository = new PostRepository()
    }

    create = async ({ user_id, content, reference_post = null }) => {

        if (reference_post !== null) {
            const postExists = await this.#postRepository.readOne({ id: reference_post })

            if ( !postExists || postExists.reference_post !== null ) throw new AppError('Post não encontrado')
        }

        console.log(reference_post)
        const result = await this.#postRepository.create({
            user_id,
            content,
            reference_post
        })

        return result
    }

    read = async (where) => {
        const result = await this.#postRepository.read(where)// <- { name: name }

        if ( !result ) throw new AppError('Post não encontrado')

        return result
    }

    readOne = async (where) => {
        const result = await this.#postRepository.readOne(where)

        if ( !result ) throw new AppError('Post não encontrado')

        return result
    }

    update = async (data, where) => {
        if ( Object.keys(data).length === 0 ) throw new AppError('Nenhum dado enviado', 400)

        const result = await this.#postRepository.update(data, where)

        if (!result) throw new AppError('Post não encontrado') 

        return result
    }

    delete = async (where) => {
        const result = await this.#postRepository.delete(where)
        
        if (!result) throw new AppError('Post não encontrado') 

        return true
    }
}

module.exports = { PostService }