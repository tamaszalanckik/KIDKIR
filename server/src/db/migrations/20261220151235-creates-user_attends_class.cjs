'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("user_attends_class", {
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
      classID: {
        type: Sequelize.UUID,
        primaryKey: true,
        references: {
          model: "classes",
          key: "ID",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      pending: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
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
    await queryInterface.dropTable("user_attends_class");
  }
};
