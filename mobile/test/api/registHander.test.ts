import axios, { AxiosError, AxiosResponse } from "axios";
import { regist } from "../../src/api/registHandler";
import { beforeEach, describe, expect, jest, test } from "@jest/globals";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Testing registration", () => {
    beforeEach(() => {
        mockedAxios.post.mockReset();
    });

    test("Registration fails for an existing user", async () => {
        mockedAxios.post.mockRejectedValue({
            message: "User already exists",
            response: {},
        } as AxiosError);

        const response = await regist({
            username: "kisspista1",
            email: "kiss.pista@gmail.com",
            password: "Almafa12345!",
            confirmPassword: "Almafa12345!",
        });

        expect(response[0].type).toBe("error");
        expect(mockedAxios.post).toHaveBeenCalledTimes(1);
    });

    test("Registration succeeds", async () => {
        mockedAxios.post.mockResolvedValue({
            headers: {
                session: "test-session",
            },
            data: {
                username: "kisspista1",
                message: "Registration successful",
                detail: "",
            },
        } as unknown as AxiosResponse);

        const response = await regist({
            username: "kisspista1",
            email: "kiss.pista@gmail.com",
            password: "Almafa12345!",
            confirmPassword: "Almafa12345!",
        });

        expect(response[0].type).toBe("success");
        expect(mockedAxios.post).toHaveBeenCalledWith(
            "http://localhost:1234/api/auth/register",
            {
                username: "kisspista1",
                email: "kiss.pista@gmail.com",
                password: "Almafa12345!",
                confirmPassword: "Almafa12345!",
            },
        );
    });
});