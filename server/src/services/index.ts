import db from "../db";

import { UserService } from "./UserService";
import { SessionService } from "./SessionService";
import { ClassService } from "./ClassService";

import { 
    UserRepository, 
    SessionRepository, 
    ClassRepository,
} from "../repositories";

const userRepository = new UserRepository(db.Users);
const sessionRepository = new SessionRepository(db.Sessions);
const classRepository = new ClassRepository(db.Classes);

const userService = new UserService(userRepository);
const sessionService = new SessionService(sessionRepository);
const classService = new ClassService(classRepository);

export { 
    userService, 
    sessionService,
    classService,
};
