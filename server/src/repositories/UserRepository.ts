import { UniqueConstraintError } from "sequelize";
import { BadRequestError, DBError } from "../errors";

export default class UserRepository {
    private model;

    constructor(model: any) {
        this.model = model;
    }

    async getUser(identifier: string, isEmail: boolean) {
        try {
            if (isEmail) {
                return await this.model.findOne({
                    where: {
                        email: identifier,
                    },
                });
            } else {
                return await this.model.findOne({
                    where: {
                        username: identifier,
                    },
                });
            }
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async addSession(sessionID: string, userID: string) {
        try {
            return await this.model.update(
                { sessionID },
                {
                    where: {
                        ID: userID,
                    },
                },
            );
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async createUser(
        username: string,
        email: string,
        password: string,
        role: string,
    ) {
        try {
            return await this.model.create({
                username,
                email,
                password,
                role,
            });
        } catch (error) {
            if (error instanceof UniqueConstraintError) {
                throw new BadRequestError("There is already a user with this username or email.", { status : 409 });
            }
            throw new DBError(error as Error);
        }
    }

    async getUserFromID(id: string) {
        try {
            return await this.model.findOne({
                where: {
                    ID: id,
                },
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async getUserDetails(ID:string) {
        try {
            return await this.model.findOne({
                where : { ID },
                attributes : ["username", "email", "role"]
            });
        } catch (error) {
            throw new DBError(error as Error);
        }

    }
}
