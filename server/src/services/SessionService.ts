import type { SessionRepository } from "../repositories/SessionRepository";

export class SessionService {
    private repository;
    
    constructor (repository:SessionRepository) {
        this.repository = repository;
    }

    async createSession(sessionID:string, maxage:number, user:any) {
        return await this.repository.createSession(sessionID, maxage, user);
    }
}