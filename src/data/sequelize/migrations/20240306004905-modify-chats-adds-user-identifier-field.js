'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    queryInterface.addColumn(
      'chats',
      'user_id',
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          field: 'id',
        },
        after: 'id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      }, 
    )
  },

  async down (queryInterface, Sequelize) {
    queryInterface.removeColumn('chats', 'user_id')
  }
}