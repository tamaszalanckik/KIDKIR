'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("card_tasks", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("card_tasks", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("card_tasks", "taskID", {
      type : Sequelize.UUID,
      references : {
        model : "tasks",
        key : "ID"
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("card_tasks", "createdAt");
    await queryInterface.removeColumn("card_tasks", "updatedAt");
    await queryInterface.removeColumn("card_tasks", "taskID");
  }
};
