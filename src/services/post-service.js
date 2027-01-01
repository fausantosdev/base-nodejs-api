const { AppError } = require('../shared/utils/app-error')
const { redisHelper } = require('../data/redis/redis-helper')

class PostService {
    #postRepository
    #fileService

    constructor (postRepository, fileService) {
        this.#postRepository = postRepository
        this.#fileService = fileService
    }

    create = async ({ user_id, content, file_id, reference_post = null }) => {
      if (reference_post !== null) {
        const postExists = await this.#postRepository.readOne({ id: reference_post })

        if ( !postExists || postExists.reference_post !== null ) throw new AppError('Post não encontrado', 404)
      }

      // Valida o arquivo ANTES de gravar o post
      if (file_id) {
        await this.#fileService.findPendingFile({ file_id, user_id })
      }

      const post = await this.#postRepository.create({
        user_id,
        content,
        reference_post
      })

      if (file_id) {
        await this.#fileService.attachToPost({
          file_id,
          post_id: post.id,
          user_id
        })
      }

      return post
    }

    read = async (user_id = null) => {
        /*const cacheKey = 'cachedPosts'
        const cachedPosts = await redisHelper.get(cacheKey)

        if(cachedPosts) {
          return JSON.parse(cachedPosts)
        }*/

        const result = await this.#postRepository.read({
          where: { reference_post: null },
          user_id
        })

        if ( !result ) throw new AppError('Post não encontrado', 404)

        //await redisHelper.set('cachedPosts', JSON.stringify(result), 60)

        return result
    }

    fetchComments = async (postId) => {
      const result = await this.#postRepository.read({
        where: { reference_post: postId }
      })

      return result
    }

    readOne = async (where) => {
        const result = await this.#postRepository.readOne(where)

        if ( !result ) throw new AppError('Post não encontrado', 404)

        return result
    }

    update = async (data, where) => {
        if ( Object.keys(data).length === 0 ) throw new AppError('Nenhum dado enviado', 400)

        const result = await this.#postRepository.update(data, where)

        if (!result) throw new AppError('Post não encontrado', 404)

        return result
    }

    delete = async (where) => {
        const result = await this.#postRepository.delete(where)

        if (!result) throw new AppError('Post não encontrado', 404)

        return true
    }
}

module.exports = { PostService }
