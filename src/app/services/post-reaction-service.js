const { AppError } = require('../../shared/utils/app-error')

class PostReactionService {
  #postReactionRepository

  constructor (postReactionRepository) {
    this.#postReactionRepository = postReactionRepository
  }

  like = async ({ user_id, post_id }) => {
    const alreadyLiked = await this.#postReactionRepository.liked({
      user_id,
      post_id
    })

    if(alreadyLiked){
      const result = await this.#postReactionRepository.unlike({
        user_id,
        post_id
      })
      return { liked: false }
    }

    await this.#postReactionRepository.like({
      user_id,
      post_id
    })
    return { liked: true }
  }
}

module.exports = { PostReactionService }
