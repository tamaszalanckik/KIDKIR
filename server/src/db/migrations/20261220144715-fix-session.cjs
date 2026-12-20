'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("sessions", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("sessions", "updatedAt", {
      type : Sequelize.DATE
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("sessions", "createdAt");
    await queryInterface.removeColumn("sessions", "updatedAt");
  }
};
