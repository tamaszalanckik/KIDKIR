import Toast from "@/interfaces/toast";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { errHandler, resHandler } from "@/utils/toastHandler";
import { auth } from "@/hooks/useAuth";
import { Dispatch, SetStateAction } from "react";
import { UserDetails } from "@/interfaces/userDetails";

export async function getUserDetails(setUser: Dispatch<SetStateAction<UserDetails | undefined>>): Promise<Toast[]> {
    const response = axios.get(`${BASE_URL}/user/details`, {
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
        return errHandler(err);
    });

    return response;
}