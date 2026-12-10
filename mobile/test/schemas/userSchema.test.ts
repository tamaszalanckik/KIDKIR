import { emailSchema, usernameSchema, passwordSchema } from "../../src/schemas/userSchema";
import { describe, test, expect } from "@jest/globals"

describe("Testing emailSchema", () => {
    test("Should be true", () => {
        expect(emailSchema.safeParse("kispista.ferenc@gmail.com").success).toBe(true);
    });
    test("Should be true", () => {
        expect(emailSchema.safeParse("almafa@alma.alma").success).toBe(true);
    });
    test("Should be false", () => {
        expect(emailSchema.safeParse("kispista.ferenc@gmail").success).toBe(false);
    });
    test("Should be false", () => {
        expect(emailSchema.safeParse("almafaalma.alma").success).toBe(false);
    });
});

describe("Testing usernameSchema", () => {
    test("Should be true", () => {
        expect(usernameSchema.safeParse("ferencsándor2").success).toBe(true);
    });
    test("Should be true", () => {
        expect(usernameSchema.safeParse("sanyika123456789").success).toBe(true);
    });
    test("Should be false", () => {
        expect(usernameSchema.safeParse("a").success).toBe(false);
    });
    test("Should be false", () => {
        expect(usernameSchema.safeParse("FerencSándorGyulaGyörgy").success).toBe(false);
    });
});

describe("Testing passwordSchema", () => {
    test("Should be true", () => {
        expect(passwordSchema.safeParse("Alamfa12345!").success).toBe(true);
    });
    test("Should be true", () => {
        expect(passwordSchema.safeParse("Sanyika123456789@").success).toBe(true);
    });
    test("Should be false", () => {
        expect(passwordSchema.safeParse("a").success).toBe(false);
    });
    test("Should be false", () => {
        expect(passwordSchema.safeParse("FerencSándorGyulaGyörgy").success).toBe(false);
    });
});