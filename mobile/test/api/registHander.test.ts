import Toast from "../../src/interfaces/toast";
import { regist } from "../../src/api/registHandler";
import { describe, test, expect } from "@jest/globals";

describe("Testing regist", () => {
    test("Registering kispista1", async () => {
        const user = {
            username: "kisspista1",
            email: "kiss.pista@gmail.com",
            password: "Almafa12345!",
            confirmPassword: "Almafa12345!"
        }
        const response:Toast[] = await regist(user);
        expect(response[0].type).toBe("error");
    });
});