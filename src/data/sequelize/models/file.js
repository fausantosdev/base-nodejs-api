const { DataTypes, Model } = require('sequelize')

class File extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.NUMBER,
        post_id: DataTypes.NUMBER,
        name: DataTypes.STRING,
        mime_type: DataTypes.STRING,
        size: DataTypes.NUMBER,
        status: DataTypes.ENUM(
          'attached',
          'pending'
        ),
      },
      {
        sequelize,
      }
    )

    return this
  }

  static associate(models) {
    this.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user'
    })
    this.belongsTo(models.Post, {
      foreignKey: 'post_id',
      as: 'post'
    })
  }
}

module.exports = { File }
