const { DataTypes, Model, Sequelize } = require('sequelize')

class Post extends Model {
  static init(sequelize) {
    super.init(
      {
        user_id: DataTypes.NUMBER,
        reference_post: DataTypes.NUMBER,
        content: DataTypes.TEXT,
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

  static associate(models) {
    // Category.hasMany(Category, { as: 'subcategories', foreignKey: 'parentCategoryId' });
    this.hasMany(models.Post, { foreignKey: 'reference_post', as: 'comments' })
    this.belongsTo(models.Post, { foreignKey: 'reference_post', as: 'post_id' })
  }
}

module.exports = { Post }