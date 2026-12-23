import * as z from "zod";

export const classNameSchema = z.string().min(4).max(25).regex(/^[a-zA-Z0-9áéíóúüűöőÁÉÍÓÚÜŰÖŐ _.-]+$/);