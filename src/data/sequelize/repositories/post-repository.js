const { Post } = require('../models/post')

class PostRepository {
  #post

  constructor () {
    this.#post = Post
  }

  create = async ({ user_id, content }) => {  
    const post = await this.#post.create({
      user_id,
      content
    })

    return post
  }

  read = async (where = null) => {
    const post = where ? 
      await this.#post.findAll({ where, order: [ ['created_at', 'DESC'] ] }) :
      await this.#post.findAll({ order: [ ['created_at', 'DESC'] ] })

    if (!post) return false

    return post
  }

  readOne = async (where) => {
    const post = await this.#post.findOne({ where })

    if (!post) return false

    return post
  }

  update = async (data, where) => {
    const post = await this.#post.findOne({ where })

    if (!post) return false

    const updated = await post.update(data)

    return updated
  }

  delete = async (where) => {
    const post = await this.#post.findOne({ where })

    if (!post) return false

    const deleted = post.destroy()

    return deleted
  }
}

module.exports = { PostRepository }