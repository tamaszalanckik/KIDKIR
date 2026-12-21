import db from "../db";

import { UserService } from "./UserService";
import { SessionService } from "./SessionService";
import { ClassService } from "./ClassService";
import { InvitationService } from "./InvitationService";

import { 
    UserRepository, 
    SessionRepository, 
    ClassRepository,
    InvitationRepository,
} from "../repositories";

const userRepository = new UserRepository(db.Users);
const sessionRepository = new SessionRepository(db.Sessions);
const classRepository = new ClassRepository(db.Classes);
const invitationRepository = new InvitationRepository(db.UserAttendsClasses);

const userService = new UserService(userRepository);
const sessionService = new SessionService(sessionRepository);
const classService = new ClassService(classRepository);
const invitationService = new InvitationService(invitationRepository);

export { 
    userService, 
    sessionService,
    classService,
    invitationService,
};
