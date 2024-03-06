'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    queryInterface.addColumn(
      'chats',
      'user_id',
      {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          field: 'id',
        },
        after: 'id'
      }, 
    )
  },

  async down (queryInterface, Sequelize) {
    queryInterface.removeColumn('chats', 'user_id')
  }
}
