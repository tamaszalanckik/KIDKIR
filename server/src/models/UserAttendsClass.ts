import { Model, DataTypes, Sequelize } from "sequelize";

export default (sequelize: Sequelize) => {
    class UserAttendsClass extends Model {}

    UserAttendsClass.init(
        {
            pending: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: true
            },
        },
        {
            sequelize,
            modelName: "UserAttendsClass",
            tableName: "user_attends_class",
        },
    );

    return UserAttendsClass;
};
