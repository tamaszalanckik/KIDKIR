import { hash } from "bcrypt";
import type { UserRepository } from "../repositories";

export class UserService {
    private repository;

    constructor(repository:UserRepository) {
        this.repository = repository;
    }

    async getUser(identifier:string, isEmail:boolean) {
        return await this.repository.getUser(identifier, isEmail);
    }

    async getUserFromID(id:string){
        return await this.repository.getUserFromID(id);
    }

    async addSession(sessionID:string, userID:string) {
        return await this.repository.addSession(sessionID, userID);
    }

    async createUser(username:string, email:string, password:string, role:string) {
        const hashedPassword = await hash(password, Number(process.env.SALT));
        return await this.repository.createUser(username, email, hashedPassword, role);
    }
}