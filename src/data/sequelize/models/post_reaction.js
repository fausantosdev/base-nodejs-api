const { DataTypes, Model } = require('sequelize')

class PostReaction extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.INTEGER,
        post_id: DataTypes.INTEGER,
      },
      {
        sequelize,
        tableName: 'post_reactions',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false,
      }
    )

    return this
  }

  static associate(models) {
    this.belongsTo(models.User, { foreignKey: 'user_id' })
    this.belongsTo(models.Post, { foreignKey: 'post_id' })
  }
}

module.exports = { PostReaction }
