import * as z from "zod";

export const emailSchema = z.email();

export const passwordSchema = z.string().min(12).max(100).regex(/[a-z]/).regex(/[A-Z]/).regex(/[0-9]/).regex(/[#?!@$%^&*-]/).regex(/^[a-zA-Z0-9#?!@$%^&*-]+$/);

export const usernameSchema = z.string().min(8).max(20).regex(/^[a-zA-Z0-9áéíóúüűöőÁÉÍÓÚÜŰÖŐ _.-]+$/);