const { DataTypes, Model } = require('sequelize')

class Message extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.STRING,
        chat_id: DataTypes.STRING,
        message: DataTypes.TEXT,
      },
      {
        sequelize,
      }
    )

    return this
  }

  static associate(models) {
    this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' })
    this.belongsTo(models.Chat, { foreignKey: 'chat_id', as: 'chat' })
  }
}

module.exports = { Message }