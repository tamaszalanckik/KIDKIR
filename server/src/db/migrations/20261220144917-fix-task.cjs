'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("tasks", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("tasks", "updatedAt", {
      type : Sequelize.DATE
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("tasks", "createdAt");
    await queryInterface.removeColumn("tasks", "updatedAt");
  }
};
