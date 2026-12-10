import Toast from "@/interfaces/toast";
import { login } from "../../src/api/loginHandler";
import { describe, test, expect } from "@jest/globals";

describe("Testing regist", () => {
    test("asd", async () => {
        const user = {
            identifier: "kisspista1",
            password: "Almafa12345!",
        }
        const response:Toast[] = await login(user);
        expect(response[0].type).toBe("success");
    });
    test("asd", async () => {
        const user = {
            identifier: "kiss.pista@gmail.com",
            password: "Almafa12345!",
        }
        const response:Toast[] = await login(user);
        expect(response[0].type).toBe("success");
    });
});