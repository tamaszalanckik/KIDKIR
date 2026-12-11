import axios, { AxiosResponse } from "axios";
import { login } from "../../src/api/loginHandler";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Testing login", () => {
    beforeEach(() => {
        mockedAxios.post.mockReset();
    });

    test("Logging in with username", async () => {
        mockedAxios.post.mockResolvedValue({
            headers: {
                session: "test-session",
            },
            data: {
                username: "kisspista1",
                message: "Login successful",
                detail: "",
            },
        } as unknown as AxiosResponse);

        const response = await login({
            identifier: "kisspista1",
            password: "Almafa12345!",
        });

        expect(response[0].type).toBe("success");
        expect(mockedAxios.post).toHaveBeenCalledWith(
            "http://localhost:1234/api/auth/login",
            {
                identifier: "kisspista1",
                password: "Almafa12345!",
            },
        );
    });

    test("Logging in with email", async () => {
        mockedAxios.post.mockResolvedValue({
            headers: {
                session: "test-session",
            },
            data: {
                email: "kiss.pista@gmail.com",
                message: "Login successful",
                detail: "",
            },
        } as unknown as AxiosResponse);

        const response = await login({
            identifier: "kiss.pista@gmail.com",
            password: "Almafa12345!",
        });

        expect(response[0].type).toBe("success");
        expect(mockedAxios.post).toHaveBeenCalledWith(
            "http://localhost:1234/api/auth/login",
            {
                identifier: "kiss.pista@gmail.com",
                password: "Almafa12345!",
            },
        );
    });
});