const { DataTypes, Model } = require('sequelize')

class Member extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: {
          type: DataTypes.INTEGER,
          primaryKey: true
        },
        chat_id:{ 
          type: DataTypes.INTEGER,
          primaryKey: true
        },
        type: DataTypes.ENUM('admin', 'moderator', 'user'),
      },
      {
        tableName: 'users_chats',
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

module.exports = { Member }