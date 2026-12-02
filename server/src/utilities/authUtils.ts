import bcrypt from "bcrypt";

import z from "zod";
const emailScheme = z.email();

export function isEmail(identifier:string):boolean {
    return emailScheme.safeParse(identifier).success;
}

export function checkPassword(password:string, hash:string):boolean {
    return bcrypt.compareSync(password, hash);
}