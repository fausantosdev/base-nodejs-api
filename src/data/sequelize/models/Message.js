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
}

module.exports = { Message }