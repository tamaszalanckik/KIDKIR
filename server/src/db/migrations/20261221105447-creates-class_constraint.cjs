'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, _) {
    await queryInterface.addConstraint("classes", {
      fields: ["name", "teacherID"],
      type: "unique",
      name: "unique_class_name_per_teacher", // Egyedi név a megkötésnek
    });
  },

  async down (queryInterface, _) {
    await queryInterface.removeConstraint("classes", "unique_class_name_per_teacher");
  }
};
