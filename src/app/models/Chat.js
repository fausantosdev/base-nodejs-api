const { DataTypes, Model } = require('sequelize')

class Chat extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        type: DataTypes.ENUM('public', 'private'),
      },
      {
        sequelize,
      }
    )

    return this
  }
}

module.exports = Chat