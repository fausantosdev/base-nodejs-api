const { Post } = require('../../../data/sequelize/models/post')
const { User } = require('../../../data/sequelize/models/user')

class PostRepository {
  #post

  constructor () {
    this.#post = Post
  }

  create = async ({ user_id, content, reference_post }) => {
    const post = await this.#post.create({
      user_id,
      content,
      reference_post
    })

    return post
  }

  read = async (where = null) => {
    const post = where ?
      await this.#post.findAll({
        where,
        attributes: [ 'id', 'reference_post', 'content', 'created_at', 'updated_at'  ],
        include: [
          {
            model: User,
            as: 'author',
            attributes: [ 'id', 'name' ]
          },
          {
            model: Post,
            as: 'comments',
            attributes: [ 'id', 'content', 'created_at', 'updated_at' ],
            include: [
              {
                model: User,
                as: 'author',
                attributes: [ 'id', 'name' ]
              },
            ]
          }
        ],
        order: [
          ['created_at', 'DESC'],
          ['comments', 'created_at', 'ASC']
        ]
      }) :
      await this.#post.findAll({
        order: [ ['created_at', 'DESC'] ]
      })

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
