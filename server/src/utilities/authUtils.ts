import z from "zod";
const emailScheme = z.email();

export function isEmail(identifier:string):boolean {
    return emailScheme.safeParse(identifier).success;
}