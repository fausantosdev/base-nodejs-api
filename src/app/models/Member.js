const { DataTypes, Model } = require('sequelize')

class Member extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.INTEGER,
        chat_id: DataTypes.INTEGER,
        type: DataTypes.ENUM('admin', 'moderator', 'user'),
      },
      {
        sequelize,
      }
    )
    return this
  }
}

module.exports = Member