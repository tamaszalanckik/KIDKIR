'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("cards", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("cards", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("cards", "card_taskID", {
      type : Sequelize.UUID,
      references : {
        model : "card_tasks",
        key : "ID"
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("cards", "createdAt");
    await queryInterface.removeColumn("cards", "updatedAt");
    await queryInterface.removeColumn("cards", "card_taskID");
  }
};
