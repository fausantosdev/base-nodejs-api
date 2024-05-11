const { DataTypes, Model } = require('sequelize')

class Chat extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        user_id: DataTypes.NUMBER,
        type: DataTypes.ENUM('public', 'private'),
      },
      {
        sequelize,
      }
    )
    
    return this
  }

  static associate(models) {
    this.hasMany(models.Member, { foreignKey: 'chat_id', as: 'members' })
  }
}

module.exports = { Chat }