'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("task_group_contains_task", {
      task_groupID: {
        type: Sequelize.UUID, 
        primaryKey: true,
        references: {
          model: "task_groups", 
          key: "ID",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      taskID: {
        type: Sequelize.UUID, 
        primaryKey: true,
        references: {
          model: "tasks", 
          key: "ID",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      createdAt: {
        type: Sequelize.DATE,
      },
      updatedAt: {
        type: Sequelize.DATE,
      }
    });
  },

  async down (queryInterface, _) {
    await queryInterface.dropTable("task_group_contains_task");
  }
};
