import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { errHandler, resHandler } from "@/utils/toastHandler";
import { auth } from "@/hooks/useAuth";

export function handleInvitation(curr: Class, uriPath: string, method: "patch" | "delete"): Promise<Toast[]>{
    const response = axios[method](`${BASE_URL}/class/invite/${uriPath}`, curr, {
        headers: {
            "Session": auth.session
        }
    })
    .then((res: AxiosResponse) => {
        return resHandler(res);
    })
    .catch((err: AxiosError) => {
        return errHandler(err);
    });

    return response;
}