import type { NextFunction, Request, Response } from "express";
import { activeSessions, logout } from "../controllers/authController";
import { sessionService, userService } from "../services";
import { createSession } from "../utilities/authUtils";

export async function isActive(req:Request, res:Response, next:NextFunction) {
    const { session } = req.body;

    if (!session) return res.status(400).json({ message : "Authentication failed1." });

    const currentSession = activeSessions.find(e => e.hash === session);
    if (!currentSession) return res.status(404).json({ message  : "There is no user with this session." });

    const elapsedTimeShort = Date.now() - currentSession.generatedAt;
    if (elapsedTimeShort < currentSession.age) return next();

    const response = await userService.getUserFromID(currentSession.userID)
    if (!response) return res.status(404).json({ message  : "There is no user with this identifier." });
    
    const user = response.dataValues;
    if (!user.sessionID) return res.status(400).json({ message : "There is no user logged in." });

    const sessionResponse = await sessionService.getSession(user.sessionID);
    if (!sessionResponse) return res.status(404).json({ message  : "There is no session with this identifier." });

    const longSession = sessionResponse.dateValues;
    const elapsedTimeLong = Date.now() - longSession.createdAt;
    if (elapsedTimeLong > longSession.expires_in) return logout(req, res, next);
    
    await createSession(req, res, currentSession.userID);
    return next();
}