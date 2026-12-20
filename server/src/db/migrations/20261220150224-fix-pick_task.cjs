'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("pick_tasks", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("pick_tasks", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("pick_tasks", "taskID", {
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
    await queryInterface.removeColumn("pick_tasks", "createdAt");
    await queryInterface.removeColumn("pick_tasks", "updatedAt");
    await queryInterface.removeColumn("pick_tasks", "taskID");
  }
};
