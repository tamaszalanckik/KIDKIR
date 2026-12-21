import { DBError } from "../errors";

export class SessionRepository {
    private model;

    constructor(model: any) {
        this.model = model;
    }

    async createSession(sessionID: string, maxage: number, userID: string) {
        try {
            return await this.model.create({
                expires_in: maxage,
                session: sessionID,
                userID,
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async deleteSession(sessionID: string) {
        try {
            return await this.model.destroy({
                where: {
                    session: sessionID,
                },
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }

    async getSessionFromUserID(id: string) {
        try {
            return await this.model.getOne({
                where: {
                    userID: id,
                },
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }
}
