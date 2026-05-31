const { DataTypes, Model } = require('sequelize')
const hash = require('../../../shared/lib/hash')

class User extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        username: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.VIRTUAL,
        password_hash: DataTypes.STRING,
        avatar: DataTypes.STRING,
        type: DataTypes.ENUM('admin', 'user'),
        password_reset_token: DataTypes.STRING,
        password_reset_expires: DataTypes.DATE
      },
      {
        sequelize,
      }
    )

    this.addHook('beforeSave', async user => {
      if (user.password) {
        user.password_hash = await hash.hash(user.password)
      }
    })

    return this
  }

  async checkPassword(password) {
    return await hash.compare(password, this.password_hash)
  }

  static associate(models) {
    this.hasMany(models.Post, { foreignKey: 'user_id', as: 'posts' })
    this.belongsToMany(models.Post, {
      through: models.PostReaction,
      foreignKey: 'user_id',
      otherKey: 'post_id',
      as: 'liked_posts'
    })
    this.hasMany(models.File, {
      foreignKey: 'user_id',
      as: 'files'
    })
  }
}

module.exports = { User }
