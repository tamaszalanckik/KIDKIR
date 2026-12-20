'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("answers", "createdAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("answers", "updatedAt", {
      type : Sequelize.DATE
    });

    await queryInterface.addColumn("answers", "pick_taskID", {
      type : Sequelize.UUID,
      references : {
        model : "pick_tasks",
        key : "ID"
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeColumn("answers", "createdAt");
    await queryInterface.removeColumn("answers", "updatedAt");
    await queryInterface.removeColumn("answers", "pick_taskID");
  }
};
