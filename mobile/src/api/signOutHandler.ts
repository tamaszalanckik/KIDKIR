import { auth, resetAuth } from "@/hooks/useAuth";
import axios from "axios";
import { BASE_URL } from "./base";
import { ImperativeRouter } from "expo-router";

/**
 * This function signs out the user, then redirect to base
 * 
 * @param router route for routing between pages
 */

export async function signOut(router: ImperativeRouter): Promise<void> {
    axios.post(`${BASE_URL}/api/auth/logout`, null, {
        headers: {
            "Session": auth.session
        }
    })
    .then(() => {
        resetAuth();
        router.push("/");
    })
    .catch(() => {});
}