import type { SessionRepository } from "../repositories/SessionRepository";

export class SessionService {
    private repository;

    constructor(repository: SessionRepository) {
        this.repository = repository;
    }

    async createSession(sessionID: string, maxage: number, userID: string) {
        return await this.repository.createSession(sessionID, maxage, userID);
    }

    async deleteSession(sessionID: string) {
        return await this.repository.deleteSession(sessionID);
    }

    async getSessionFromUserID(id: string) {
        return await this.repository.getSessionFromUserID(id);
    }
}
