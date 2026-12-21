import type { NextFunction, Request, Response } from "express";
import { activeSessions, logout } from "../controllers/authController";
import { sessionService, userService } from "../services";
import { createSession } from "../utilities/authUtils";
import { ForbiddenError, NotFoundError } from "../errors";

export async function isActive(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const session = req.get("session");

    if (!session) throw new NotFoundError("Authentication failed.");

    const currentSession = activeSessions.find((e) => e.hash === session);
    if (!currentSession)
        throw new NotFoundError("There is no user with this session.");

    res.locals.userID = currentSession.userID;
    
    const elapsedTimeShort = Date.now() - Number(currentSession.generatedAt);
    if (elapsedTimeShort < currentSession.age) return next();

    const sessionResponse = await sessionService.getSessionFromUserID(currentSession.userID);
    if (!sessionResponse)
        throw new NotFoundError("There is no session with this identifier.");

    const longSession = sessionResponse.dateValues;
    const elapsedTimeLong = Date.now() - longSession.createdAt;
    if (elapsedTimeLong > longSession.expires_in) return logout(req, res, next);

    await createSession(req, res, currentSession.userID);
    return next();
}

export function hasRole(roles:string[]) {
    return async (req: Request, res: Response, next: NextFunction) => {
        isActive(req, res, next);

        const response = await userService.getUserFromID(res.locals.userID);
        if (!response) 
            throw new NotFoundError("There is no user with this identifier.");

        const user = response.dataValues;

        if (user.role === "admin" || roles.includes(user.role)) return next();

        throw new ForbiddenError();
    }
}