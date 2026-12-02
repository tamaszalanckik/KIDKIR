import db from "../db";

import { UserService } from "./userService";

import { UserRepository } from "../repositories";

const userRepository = new UserRepository(db.Users);

const userService = new UserService(userRepository);

export {
    userService
}