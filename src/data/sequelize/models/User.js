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
    this.hasMany(models.Member, { as: 'members' })
  }

  static associate(models) {
    this.hasMany(models.Post, { as: 'posts' })
  }
}

module.exports = { User }