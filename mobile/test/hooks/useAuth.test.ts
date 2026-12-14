import { describe, expect, test } from "@jest/globals";
import { handleAuth, auth } from "../../src/hooks/useAuth";
import { AxiosResponse } from "axios";

describe("Testing useAuth", () => {
    handleAuth({
        headers : {
            session : "Tengerisun"
        },
        data : {
            username : "kissferenc1"
        }
    } as unknown as AxiosResponse);
    test("auth should have the given session and username", () => {
        expect(auth.session).toBe("Tengerisun");
        expect(auth.username).toBe("kissferenc1");
    });
});