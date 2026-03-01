'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'avatar', {
      type: Sequelize.STRING,
      allowNull: true,
      after: 'email', // opcional (funciona em MySQL/MariaDB)
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'avatar')
  }
};
