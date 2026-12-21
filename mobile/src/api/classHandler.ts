import Class from "@/interfaces/class";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { auth } from "@/hooks/useAuth";
import Toast from "@/interfaces/toast";
import { Dispatch, SetStateAction } from "react";
import { errHandler, resHandler } from "@/utils/toastHandler";

export async function getClasses(setClasses: Dispatch<SetStateAction<Class[]>>): Promise<Toast[]> {
    const response = axios.get(`${BASE_URL}/classes`, {
        headers: {
            "Session": auth.session
        }
    })
    .then((res: AxiosResponse) => {
        const { classes } = res.data;

        if (classes.length != 0) {
            setClasses(classes);
        }

        return resHandler(res);
    })
    .catch((err: AxiosError) => {
        return errHandler(err);
    });

    return response;
}