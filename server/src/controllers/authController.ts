import { type Request, type NextFunction, type Response } from "express";

import { checkPassword, createSession } from "../utilities/authUtils";

import { userService, sessionService } from "../services";
import { BadRequestError, NotFoundError } from "../errors";
import type { ActiveSession } from "../interfaces/activeSession.model";

export const activeSessions: ActiveSession[] = [];

export async function login(req: Request, res: Response, next: NextFunction) {
    const { identifier, password } = req.body;

    if (!identifier || !password)
        throw new BadRequestError("Identifier or password is not provided.");

    const response = await userService.getUser(identifier);
    if (!response)
        throw new NotFoundError("There is no user with this identifier.");

    const user = response.dataValues;
    if (!checkPassword(password, user.password))
        throw new BadRequestError(
            "There is no user with this identifier and password combination.",
        );

    await new Promise<void>((resolve, reject) => {
        req.session.save((err) => {
            if (err) reject(err);
            else resolve();
        });
    });

    await createSession(req, res, user.ID);

    return res
        .status(200)
        .json({ message: "Logged in successfully.", username: user.username, role : user.role });
}

export async function logout(req: Request, res: Response, next: NextFunction) {
    const sessionID = req.sessionID;

    const deletedSession = await sessionService.deleteSession(sessionID);
    if (!deletedSession) throw new NotFoundError("There is no user logged in.");

    const session = req.get("session");
    if (!session) throw new NotFoundError("Authentication failed.");

    const sessionIndex = activeSessions.findIndex((e) => e.hash === session);
    if (sessionIndex === -1) throw new NotFoundError("Authentication failed.");
    activeSessions.splice(sessionIndex, 1);

    return res.status(200).json({ message: "Logged out successfully." });
}

export async function register(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const { username, email, password, confirmPassword, role = "student" } = req.body;

    if (!username || !email || !password || !confirmPassword)
        throw new BadRequestError("Not everything is provided.");

    const response = await userService.createUser(
        username,
        email,
        password,
        confirmPassword,
        role,
    );

    await createSession(req, res, response.ID);
    return res
        .status(200)
        .json({
            message: "Registered successfully.",
            username: response.username,
            role : response.role
        });
}

export async function validation(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const userID = res.locals.userID;
    const response = await userService.getUserFromID(userID);
    if (!response) 
            throw new NotFoundError("There is no user with this identifier.");

    const user = response.dataValues;
    return res
        .status(200)
        .json({
            message: "Validated successfully.",
            username: user.username,
            role : user.role
        });
}