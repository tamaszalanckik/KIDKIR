import type { UserRepository } from "../repositories";

export class UserService {
    private repository;

    constructor(repository:UserRepository) {
        this.repository = repository;
    }

    async getUser(identifier:string, isEmail:boolean) {
        return await this.repository.getUser(identifier, isEmail);
    }

    async addSession(sessionID:string, userID:string) {
        return await this.repository.addSession(sessionID, userID);
    }
}