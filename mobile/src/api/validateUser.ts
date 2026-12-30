import axios, { AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { handleAuth } from "@/hooks/useAuth";

/**
 * This functions send a request for the server if the user has active session
 */

export async function validate(): Promise<void>{
    axios.get(`${BASE_URL}/api/auth/validation`)
    .then((res: AxiosResponse) => {
        handleAuth(res);
    })
    .catch(() => {});
}