import { type Request, type NextFunction, type Response } from "express";
import { createHmac } from "node:crypto";

import { isEmail, checkPassword, validUsername, validPassword, createSession } from "../utilities/authUtils";

import { userService, sessionService } from "../services";

export const activeSessions:any[] = [];

export async function login(req:Request, res:Response, next:NextFunction) {
    const { identifier, password } = req.body;
    
    if (!identifier || !password) return res.status(400).json({ message  : "Identifier or password is not provided." });
    
    const response = await userService.getUser(identifier, isEmail(identifier));
    if (!response) return res.status(404).json({ message  : "There is no user with this identifier." });
    
    const user = response.dataValues;
    if (!checkPassword(password, user.password)) return res.status(400).json({ message  : "There is no user with this identifier and password combination." });
    
    await new Promise<void>((resolve, reject) => {
        req.session.save((err) => {
            if (err) reject(err);
            else resolve();
        });
    });

    const finished = await createSession(req, res, user.ID);

    if (!finished) return res.status(200).json({ message : "Logged in successfully.", username : user.username });
}

export async function logout(req:Request, res:Response, next:NextFunction) {
    const sessionID = req.sessionID;

    const deletedSession = await sessionService.deleteSession(sessionID);
    if (!deletedSession) return res.status(400).json({ message  : "There is no user logged in." });
    
    const { session } = req.body;
    if (!session) return res.status(400).json({ message : "Authentication failed2." });

    const sessionIndex = activeSessions.findIndex(e => e.hash === session);
    if (sessionIndex === -1) return res.status(400).json({ message : "Authentication failed3." });
    activeSessions.splice(sessionIndex, 1);

    return res.status(200).json({ message  : "Logged out successfully." });
}

export async function register(req:Request, res:Response, next:NextFunction) {
    const { username, email, password, confirmPassword } = req.body;
    let { role } = req.body || "student";

    if (!username || !email || !password || !confirmPassword) return res.status(400).json({ message  : "Not everything is provided." });
    
    if (!isEmail(email)) return res.status(400).json({ message  : "The email is not given correctly." });
    
    if (password !== confirmPassword) return res.status(400).json({ message  : "The passwords do not match." });
    
    if (![ "teacher", "student" ].includes(role)) return res.status(400).json({ message  : "The role is not given correctly." });

    if (!validUsername(username)) return res.status(400).json({ message  : "The username is not given correctly." });
    if (!validPassword(password)) return res.status(400).json({ message  : "The password is not given correctly." });

    const response = await userService.createUser(username, email, password, role);
    if (!response) return res.status(500).json({ message  : "Internal server error." });

    const finished = await createSession(req, res, response.ID);
    if (!finished) return res.status(200).json({ message : "Registered successfully.", username : response.username });
}