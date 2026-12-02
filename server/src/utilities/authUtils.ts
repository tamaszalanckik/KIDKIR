import bcrypt from "bcrypt";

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