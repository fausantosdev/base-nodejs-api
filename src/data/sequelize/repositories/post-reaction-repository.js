const { PostReaction } = require('../models/post_reaction')

class PostReactionRepository {
  #postReaction

  constructor () {
    this.#postReaction = PostReaction
  }

  liked = async ({ user_id, post_id }) => {
    const liked = await this.#postReaction.findOne({
      where: { user_id, post_id }
    })

    return liked
  }

  like = async ({ user_id, post_id }) => {
    console.log('chegou aqui')
    const like = await this.#postReaction.create({
      user_id, post_id
    })

    return like
  }

  unlike = async ({ user_id, post_id }) => {
    const deslike = await this.#postReaction.destroy({
      where: {
        user_id, post_id
      }
    })

    return deslike
  }
}

module.exports = { PostReactionRepository }
