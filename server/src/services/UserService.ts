import { hash } from "bcrypt";
import type { UserRepository } from "../repositories";
import {
    isEmail,
    validUsername,
    validPassword,
} from "../utilities/validationUtils";
import { ValidationError } from "../errors";

export class UserService {
    private repository;

    constructor(repository: UserRepository) {
        this.repository = repository;
    }

    async getUser(identifier: string) {
        return await this.repository.getUser(identifier, isEmail(identifier));
    }

    async getUserFromID(id: string) {
        return await this.repository.getUserFromID(id);
    }

    async addSession(sessionID: string, userID: string) {
        return await this.repository.addSession(sessionID, userID);
    }

    async createUser(
        username: string,
        email: string,
        password: string,
        confirmPassword: string,
        role: string,
    ) {
        if (!isEmail(email))
            throw new ValidationError("The email is not given correctly.");

        if (password !== confirmPassword)
            throw new ValidationError("The passwords do not match.");

        if (!["teacher", "student"].includes(role))
            throw new ValidationError("The role is not given correctly.");

        if (!validUsername(username))
            throw new ValidationError("The username is not given correctly.");
        if (!validPassword(password))
            throw new ValidationError("The password is not given correctly.");

        const hashedPassword = await hash(password, Number(process.env.SALT));
        return await this.repository.createUser(
            username,
            email,
            hashedPassword,
            role,
        );
    }

    async getUserDetails(userID:string) {
        return await this.repository.getUserDetails(userID);
    }
}
