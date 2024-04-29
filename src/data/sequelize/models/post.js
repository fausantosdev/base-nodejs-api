const { DataTypes, Model } = require('sequelize')

class Post extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.NUMBER,
        content: DataTypes.TEXT
      },
      {
        sequelize,
      }
    )

    return this
  }

  static associate(models) {
    this.hasMany(models.Member, { as: 'members' })
  }
}

module.exports = { Post }