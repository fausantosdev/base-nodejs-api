const Sequelize = require('sequelize')
const { Post } = require('../models/post')
const { User } = require('../models/user')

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

  read = async ({ where = null, user_id = null }) => {
    const attributes = [
      'id', 'content', 'created_at', 'updated_at',
      [
        Sequelize.fn('COUNT', Sequelize.fn('DISTINCT', Sequelize.col('comments.id'))),
        'comments_count'
      ],
      [
        Sequelize.fn('COUNT', Sequelize.fn('DISTINCT', Sequelize.col('liked_by.id'))),
        'likes_count'
      ],
    ]

    if(user_id) {
      attributes.push([
        Sequelize.literal(`
            EXISTS (
              SELECT 1
              FROM post_reactions pr
              WHERE pr.post_id = "Post"."id"
              AND pr.user_id = ${user_id}
            )
          `),
          'liked_by_me'
        ])
    }

    const post = where ?
      await this.#post.findAll({
        where,
        attributes,
        include: [
          {
            model: User,
            as: 'author',
            attributes: [ 'id', 'name' ]
          },
          {
            model: Post,
            as: 'comments',
            attributes: [],
            duplicating: false
          },
          {
            association: 'liked_by',
            attributes: [],
            through: { attributes: [] },
            duplicating: false
          },
          {
            association: 'files',
            attributes: [
              'id',
              'name'
            ],
            separate: true
          }
        ],
        group: [ 'Post.id', 'author.id' ],
        order: [
          ['created_at', 'DESC'],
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

    const deleted = await post.destroy()

    return deleted
  }
}

module.exports = { PostRepository }
