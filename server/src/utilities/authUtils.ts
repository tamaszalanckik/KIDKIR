import { type Request, type NextFunction, type Response } from "express";
import { createHmac } from "node:crypto";
import bcrypt from "bcrypt";

import { userService, sessionService } from "../services";
import { activeSessions, } from "../controllers/authController";

import z from "zod";
const emailScheme = z.email();
const usernameSchema = z.string().min(8).max(20).regex(/[a-zA-z0-9áéíóúüűöő _.-]/);
const passwordSchema = z.string().min(12).max(100).regex(/.*[a-z].*/).regex(/.*[A-Z].*/).regex(/.*[0-9].*/).regex(/.*[#?!@$%^&*-].*/);

export function isEmail(identifier:string):boolean {
    return emailScheme.safeParse(identifier).success;
}

export function checkPassword(password:string, hash:string):boolean {
    return bcrypt.compareSync(password, hash);
}

export function validUsername(username:string):boolean {
    return usernameSchema.safeParse(username).success;
}

export function validPassword(password:string):boolean {
    return passwordSchema.safeParse(password).success;
}

export async function createSession(req:Request, res:Response, id:string) {
    let session;
    try {
        session = await sessionService.createSession(req.sessionID, req.session.cookie.maxAge!);
    } catch (error) {
        res.status(500).json({ message : "There is a user already logged in from this device." });
        return true;
    }
    await userService.addSession(session.dataValues.ID, id);

    const hash = createHmac("sha256", process.env.CRYPTO_SECRET!).update(`${Math.random() * Number(process.env.CRYPTO_NUMBER!)}`).digest("hex");

    const sessionIndex = activeSessions.findIndex(e => e.userID === id);
    if (sessionIndex !== -1) activeSessions.splice(sessionIndex, 1);

    activeSessions.push({ hash, userID : id, age : 1000 * 60 * 15, generatedAt : new Date() });

    console.log(activeSessions);

    res.set("session", hash);

    return false;
}