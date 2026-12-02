import db from "../db";

import { UserService } from "./UserService";

import { UserRepository } from "../repositories";
import { SessionRepository } from "../repositories/SessionRepository";
import { SessionService } from "./SessionService";

const userRepository = new UserRepository(db.Users);
const sessionRepository = new SessionRepository(db.Sessions);

const userService = new UserService(userRepository);
const sessionService = new SessionService(sessionRepository);

export {
    userService,
    sessionService
}