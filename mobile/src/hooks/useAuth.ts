import UserAuth from "@/interfaces/userAuth";
import { AxiosResponse } from "axios";

export const auth: UserAuth = {
    session: null,
    username: null,
    role: null,
    theme: "light"
};

/**
 * This functions gets a response from server
 * Gets session from headers
 * Gets username from data
 *
 * Then saves it
 * 
 * @param res 
 */

export function handleAuth(res: AxiosResponse): void{
    const { session } = res.headers;
    const { username, role } = res.data;

    auth.session = session;
    auth.username = username;
    auth.role = role;
}

export function resetAuth(): void{
    auth.session = null;
    auth.username = null;
    auth.role = null;
}