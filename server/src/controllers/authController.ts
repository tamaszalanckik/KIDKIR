import { type Request, type NextFunction, type Response } from "express";
import { createHmac } from "node:crypto";

import { isEmail, checkPassword } from "../utilities/authUtils";

import { userService, sessionService } from "../services";

export async function login(req:Request, res:Response, next:NextFunction) {
    const { identifier, password } = req.body;
    
    if (!identifier || !password) return res.status(400).json({ message  : "Identifier or password is not provided." });
    
    const response = await userService.getUser(identifier, isEmail(identifier));
    if (!response) return res.status(404).json({ message  : "There is no user with this identifier." });
    
    const user = response.dataValues;
    if (!checkPassword(password, user.password)) return res.status(400).json({ message  : "There is no user with this identifier and password combination." });
    
    req.session.save();

    const session = await sessionService.createSession(req.sessionID, req.session.cookie.maxAge!, user);
    await userService.addSession(session.dataValues.ID, user.ID);

    const hash = createHmac("sha256", process.env.CRYPTO_SECRET!).update(`${Math.random() * Number(process.env.CRYPTO_NUMBER!)}`).digest("hex");

    return res.status(200).json({ message : "Logged in successfully.", username : user.username, session : hash });
}

export function logout(req:Request, res:Response, next:NextFunction) {
    
}

export function register(req:Request, res:Response, next:NextFunction) {
    
}