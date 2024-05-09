'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    queryInterface.addColumn(
      'posts',
      'reference_post',
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'posts',
          field: 'id',
        },
        after: 'id',
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      }, 
    )
  },

  async down (queryInterface, Sequelize) {
    queryInterface.removeColumn('posts', 'reference_post')
  }
};
