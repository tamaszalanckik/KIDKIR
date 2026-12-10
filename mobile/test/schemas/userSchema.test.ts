import { emailSchema, usernameSchema, passwordSchema } from "../../src/schemas/userSchema";
import { describe, test, expect } from "@jest/globals"

describe("Testing emailSchema", () => {
    test("kispista.ferenc@gmail.com should be email", () => {
        expect(emailSchema.safeParse("kispista.ferenc@gmail.com").success).toBe(true);
    });
    test("almafa@alma.alma should be email", () => {
        expect(emailSchema.safeParse("almafa@alma.alma").success).toBe(true);
    });
    test("kispista.ferenc@gmail should not be email", () => {
        expect(emailSchema.safeParse("kispista.ferenc@gmail").success).toBe(false);
    });
    test("almafaalma.alma should be email", () => {
        expect(emailSchema.safeParse("almafaalma.alma").success).toBe(false);
    });
});

describe("Testing usernameSchema", () => {
    test("ferencsándor2 should be username", () => {
        expect(usernameSchema.safeParse("ferencsándor2").success).toBe(true);
    });
    test("sanyika123456789 should be username", () => {
        expect(usernameSchema.safeParse("sanyika123456789").success).toBe(true);
    });
    test("a should not be username", () => {
        expect(usernameSchema.safeParse("a").success).toBe(false);
    });
    test("FerencSándorGyulaGyörgy should not be username", () => {
        expect(usernameSchema.safeParse("FerencSándorGyulaGyörgy").success).toBe(false);
    });
});

describe("Testing passwordSchema", () => {
    test("Alamfa12345! should be password", () => {
        expect(passwordSchema.safeParse("Alamfa12345!").success).toBe(true);
    });
    test("Sanyika123456789@ should be password", () => {
        expect(passwordSchema.safeParse("Sanyika123456789@").success).toBe(true);
    });
    test("a should not be password", () => {
        expect(passwordSchema.safeParse("a").success).toBe(false);
    });
    test("FerencSándorGyulaGyörgy should be not password", () => {
        expect(passwordSchema.safeParse("FerencSándorGyulaGyörgy").success).toBe(false);
    });
});