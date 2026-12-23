import { auth, resetAuth } from "@/hooks/useAuth";
import axios from "axios";
import { BASE_URL } from "./base";

/**
 * This function signs out the user, then redirect to base
 */

export async function signOut(): Promise<void> {
    axios.post(`${BASE_URL}/auth/logout`, {
        headers: {
            "Session": auth.session
        }
    })
    .then(() => {
        resetAuth();
    })
    .catch(() => {});
}