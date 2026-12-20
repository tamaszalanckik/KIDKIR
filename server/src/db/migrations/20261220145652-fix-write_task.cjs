'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("write_tasks", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("write_tasks", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("write_tasks", "taskID", {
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
    await queryInterface.removeColumn("write_tasks", "createdAt");
    await queryInterface.removeColumn("write_tasks", "updatedAt");
    await queryInterface.removeColumn("write_tasks", "taskID");
  }
};
