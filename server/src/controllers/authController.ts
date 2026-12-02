import { type Request, type NextFunction, type Response } from "express";
import { isEmail } from "../utilities/authUtils";

import { userService } from "../services";

export async function login(req:Request, res:Response, next:NextFunction) {
    console.log(req.body);
    
    const { identifier, password } = req.body;

    if (!identifier || !password) return res.status(400).json({ message  : "Identifier or password is not provided." });

    const user = await userService.getUser(identifier, isEmail(identifier));
    console.log(user);
}

export function logout(req:Request, res:Response, next:NextFunction) {
    
}

export function register(req:Request, res:Response, next:NextFunction) {
    
}