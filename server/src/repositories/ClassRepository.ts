import { UniqueConstraintError } from "sequelize";
import { BadRequestError, DBError } from "../errors";

export class ClassRepository {
    private model;

    constructor(model: any) {
        this.model = model;
    }

    async createClass(name:string, teacherID:string) {
        try {
            return await this.model.create({
                name,
                teacherID,
            });
        } catch (error) {
            if (error instanceof UniqueConstraintError) {
                throw new BadRequestError("There is already a class with this name under this teacher." + error.message, { status : 409 });
            }
            throw new DBError(error as Error);
        }
    }

    async getClass(name:string, teacherID:string) {
        try {
            return await this.model.findOne({
                where : {
                    name,
                    teacherID,
                }
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async getClassDetails(classID:string) {
        try {
            return await this.model.findOne({
                where : {
                    ID : classID
                },
                include : [
                    {
                        association: "teacher",

                        attributes: ["username", "email", "role"],
                    },
                    {
                        association : "users",

                        attributes : ["username", "email", "role"],
                        through: { attributes: [] }
                    },
                ],
                attributes : {
                    exclude : ["ID", "teacherID", "createdAt", "updatedAt"]
                }
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async getPendingClasses(ID:string) {
        try {
            return await this.model.findAll({
                attributes : ["name"],

                include : [
                    {
                        association : "users",
                        attributes: [],

                        where : {
                            ID
                        },

                        through : {
                            attributes: [],
                            where : {
                                pending : true
                            }
                        }
                    },
                    {
                        association : "teacher",
                        attributes: ["username", "email"]
                    }
                ],
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async getAttendedClasses(ID:string) {
        try {
            return await this.model.findAll({
                attributes : ["name"],

                include : [
                    {
                        association : "users",
                        attributes: [],

                        where : {
                            ID
                        },

                        through : {
                            attributes: [],
                            where : {
                                pending : false
                            }
                        }
                    },
                    {
                        association : "teacher",
                        attributes: ["username", "email"]
                    }
                ],
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async getTeachedClasses(ID:string) {
        try {
            return await this.model.findAll({
                attributes : ["name"],

                include : [
                    {
                        association : "users",
                        attributes: ["username", "email"],

                        through : {
                            attributes: ["pending"],
                            as : "invitation"
                        }
                    },
                    {
                        association : "teacher",
                        attributes: [],
                        
                        where : {
                            ID
                        },
                        
                    }
                ],
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }
}