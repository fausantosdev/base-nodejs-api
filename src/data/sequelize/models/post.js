const { DataTypes, Model, Sequelize } = require('sequelize')

class Post extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.NUMBER,
        reference_post: DataTypes.NUMBER,
        content: DataTypes.TEXT,
      },
      {
        sequelize,
      }
    )

    return this
  }

  static associate(models) {
    this.belongsTo(models.User, { foreignKey: 'user_id', as: 'author' })
    this.hasMany(models.Post, { foreignKey: 'reference_post', as: 'comments' })
    this.belongsTo(models.Post, { foreignKey: 'reference_post', as: 'post' })
    this.belongsToMany(models.User, {
      through: models.PostReaction,
      foreignKey: 'post_id',
      otherKey: 'user_id',
      as: 'liked_by'
    })
    this.hasMany(models.File, {
      foreignKey: 'post_id',
      as: 'files'
    })
  }
}

module.exports = { Post }
