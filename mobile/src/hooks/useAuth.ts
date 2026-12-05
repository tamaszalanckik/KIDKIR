import UserAuth from "@/interfaces/userAuth";
import { AxiosResponse } from "axios";

export const auth: UserAuth = {
    session: null,
    username: null,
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
    const { username } = res.data;

    auth.session = session;
    auth.username = username;
}