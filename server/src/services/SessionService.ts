import type { SessionRepository } from "../repositories/SessionRepository";

export class SessionService {
    private repository;

    constructor(repository: SessionRepository) {
        this.repository = repository;
    }

    async createSession(sessionID: string, maxage: number) {
        return await this.repository.createSession(sessionID, maxage);
    }

    async deleteSession(sessionID: string) {
        return await this.repository.deleteSession(sessionID);
    }

    async getSession(id: string) {
        return await this.repository.getSession(id);
    }
}
