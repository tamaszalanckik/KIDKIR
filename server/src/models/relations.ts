export function UserHasCustomization(U: any, C: any) {
    U.belongsTo(C, {
        foreignKey: "customizationID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    C.hasMany(U, {
        foreignKey: "customizationID",
    });
}

export function UserLoggedInWithSession(U: any, S: any) {
    S.belongsTo(U, {
        foreignKey: "userID",
    });
    
    U.hasOne(S, {
        foreignKey: "userID",

        onDelete: "SET NULL",
        onUpdate: "CASCADE",
    });
}

export function UserTeachesClass(U: any, C: any) {
    C.belongsTo(U, {
        foreignKey: "teacherID",

        as : "teacher",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    U.hasMany(C, {
        foreignKey: "teacherID",
    });
}

export function UserCreatesTaskGroup(U: any, TG: any) {
    U.hasMany(TG, {
        foreignKey: "userID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    TG.belongsTo(U, {
        foreignKey: "userID",
    });
}

export function TaskIsCardTask(T: any, C: any) {
    T.hasOne(C, {
        foreignKey: "taskID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    C.belongsTo(T, {
        foreignKey: "taskID",
    });
}

export function CardTaskContainsCard(CT: any, C: any) {
    C.belongsTo(CT, {
        foreignKey: "card_taskID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    CT.hasMany(C, {
        foreignKey: "card_taskID",
    });
}

export function TaskIsWriteTask(T: any, W: any) {
    T.hasOne(W, {
        foreignKey: "taskID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    W.belongsTo(T, {
        foreignKey: "taskID",
    });
}

export function TaskIsPickTask(T: any, P: any) {
    T.hasOne(P, {
        foreignKey: "taskID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    P.belongsTo(T, {
        foreignKey: "taskID",
    });
}

export function PickTaskIncludesAnswer(P: any, A: any) {
    A.belongsTo(P, {
        foreignKey: "pick_taskID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    P.hasMany(A, {
        foreignKey: "pick_taskID",
    });
}

export function UserDoesAttendClass(U: any, C: any, UAC: any) {
    U.belongsToMany(C, {
        through: UAC,
        foreignKey: "userID",

        as : "classes",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    C.belongsToMany(U, {
        through: UAC,
        foreignKey: "classID",

        as : "users",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });
}

export function UserDoesAnswerTask(U: any, T: any, UAT: any) {
    U.belongsToMany(T, {
        through: UAT,
        foreignKey: "userID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    T.belongsToMany(U, {
        through: UAT,
        foreignKey: {
            name: "taskID",
        },

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });
}

export function TaskGroupContainsTask(TG: any, T: any) {
    TG.belongsToMany(T, {
        through: "task_group_contains_task",
        foreignKey: "task_groupID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });

    T.belongsToMany(TG, {
        through: "task_group_contains_task",
        foreignKey: "taskID",

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });
}
