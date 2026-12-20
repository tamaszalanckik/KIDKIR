'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
   async up (queryInterface, Sequelize) {
    await queryInterface.createTable("user_answer_task", { 
      userID: {
        type: Sequelize.UUID,
        primaryKey: true,
        references: {
          model: "users",
          key: "ID",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      taskID: {
        type: Sequelize.UUDID,
        primaryKey: true,
        references: {
          model: "tasks",
          key: "ID",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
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
    await queryInterface.dropTable("user_answer_task");
  }
};
