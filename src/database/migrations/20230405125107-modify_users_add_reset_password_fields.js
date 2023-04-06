'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.addColumn(
          'users',
          'password_reset_token', {
            type: Sequelize.STRING,
            after: 'is_admin'
          }, {
            transaction: t
          }
        ),
        queryInterface.addColumn(
          'users',
          'password_reset_expires', {
            type: Sequelize.DATE,
            after: 'passwordResetToken'
          }, {
            transaction: t
          }
        )
      ])
    })
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.removeColumn('users', 'passwordResetToken', { transaction: t }),
        queryInterface.removeColumn('users', 'passwordResetExpires', { transaction: t })
      ])
    })
  }
}
