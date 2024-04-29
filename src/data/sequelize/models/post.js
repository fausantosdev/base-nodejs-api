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
    this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' })
  }
}

module.exports = { Post }