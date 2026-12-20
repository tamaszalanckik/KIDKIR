'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.removeColumn("users", "sessionID");

    await queryInterface.addColumn("sessions", "userID", {
      type : Sequelize.UUID,
      references : {
        model : "users",
        key : "ID"
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE"
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn("sessions", "userID");
  }
};
