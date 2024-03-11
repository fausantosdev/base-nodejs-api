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

  static associate(models) {
    this.hasMany(models.Member, { as: 'members' })
  }
}

module.exports = Chat