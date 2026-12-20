'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("users", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("users", "updatedAt", {
      type : Sequelize.DATE
    });
    
    await queryInterface.addColumn("users", "customizationID", {
      type : Sequelize.UUID,
      references : {
        model : "customizations",
        key : "ID"
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    });

    await queryInterface.addColumn("users", "sessionID", {
      type : Sequelize.UUID,
      references : {
        model : "sessions",
        key : "ID"
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE"
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("users", "createdAt");
    await queryInterface.removeColumn("users", "updatedAt");
    await queryInterface.removeColumn("users", "customizationID");
    await queryInterface.removeColumn("users", "sessionID");
  }
};
