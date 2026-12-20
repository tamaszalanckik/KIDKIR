'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("classes", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("classes", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("classes", "teacherID", {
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
    await queryInterface.removeColumn("classes", "createdAt");
    await queryInterface.removeColumn("classes", "updatedAt");
    await queryInterface.removeColumn("classes", "teacherID");
  }
};
