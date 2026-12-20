'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("task_groups", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("task_groups", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("task_groups", "userID", {
      type : Sequelize.UUID,
      references : {
        model : "users",
        key : "ID"
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("task_groups", "createdAt");
    await queryInterface.removeColumn("task_groups", "updatedAt");
    await queryInterface.removeColumn("task_groups", "userID");
  }
};
