import z from "zod";

export const emailSchema = z.email();

export const passwordSchema = z.string().min(12).max(100).regex(/.*[a-z].*/).regex(/.*[A-Z].*/).regex(/.*[0-9].*/).regex(/.*[#?!@$%^&*-].*/);