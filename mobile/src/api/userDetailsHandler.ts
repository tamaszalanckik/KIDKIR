import Toast from "@/interfaces/toast";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { errHandler, resHandler } from "@/utils/toastHandler";
import { auth } from "@/hooks/useAuth";
import { Dispatch, SetStateAction } from "react";
import UserDetails from "@/interfaces/userDetails";
import { ImperativeRouter } from "expo-router";

/**
 * This function get a useState setter makes an api call if succes then saves the data
 * 
 * @param setUser user setter
 * @param router route for routing between pages
 * @returns Toast list used for showing errors, messages to users
 */

export async function getUserDetails(setUser: Dispatch<SetStateAction<UserDetails | undefined>>, router: ImperativeRouter): Promise<Toast[]> {
    const response = axios.get(`${BASE_URL}/api/user/details`, {
        headers: {
            "Session": auth.session
        }
    })
    .then((res: AxiosResponse) => {
        const { details } = res.data;

        setUser(details);

        return resHandler(res);
    })
    .catch((err: AxiosError) => {
        return errHandler(err, router);
    });

    return response;
}