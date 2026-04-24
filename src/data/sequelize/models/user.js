const { DataTypes, Model } = require('sequelize')
const bcrypt = require('bcrypt')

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
        user.password_hash = await bcrypt.hash(user.password, 8)
      }
    })

    return this
  }

  checkPassword(password) {
    return bcrypt.compare(password, this.password_hash)
  }

  static associate(models) {
    this.hasMany(models.Post, { foreignKey: 'user_id', as: 'posts' })
    this.belongsToMany(models.Post, {
      through: models.PostReaction,
      foreignKey: 'user_id',
      otherKey: 'post_id',
      as: 'liked_posts'
    })
  }
}

module.exports = { User }
