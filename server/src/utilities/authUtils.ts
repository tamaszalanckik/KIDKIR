import { type Request, type Response } from "express";
import { createHmac } from "node:crypto";
import bcrypt from "bcrypt";

import { userService, sessionService } from "../services";
import { activeSessions } from "../controllers/authController";
import { BadRequestError } from "../errors";

export function checkPassword(password: string, hash: string): boolean {
    return bcrypt.compareSync(password, hash);
}

export async function createSession(req: Request, res: Response, id: string) {
    let session;
    try {
        session = await sessionService.createSession(
            req.sessionID,
            req.session.cookie.maxAge!,
        );
    } catch (error) {
        throw new BadRequestError(
            "There is a user already logged in from this device.",
        );
    }
    await userService.addSession(session.dataValues.ID, id);

    const hash = createHmac("sha256", process.env.CRYPTO_SECRET!)
        .update(`${Math.random() * Number(process.env.CRYPTO_NUMBER!)}`)
        .digest("hex");

    const sessionIndex = activeSessions.findIndex((e) => e.userID === id);
    if (sessionIndex !== -1) activeSessions.splice(sessionIndex, 1);

    activeSessions.push({
        hash,
        userID: id,
        age: 1000 * 60 * 15,
        generatedAt: new Date(),
    });

    res.set("session", hash);
}
