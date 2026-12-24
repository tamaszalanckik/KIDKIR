import Class from "@/interfaces/class";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { auth } from "@/hooks/useAuth";
import Toast from "@/interfaces/toast";
import { Dispatch, SetStateAction } from "react";
import { errHandler, resHandler } from "@/utils/toastHandler";
import { ImperativeRouter } from "expo-router";

/**
 * This function makes a get request for getting users classes, then saves it
 * 
 * @param setClasses classes property's setter 
 * @param uriPath uri path to invited classes or classes that user already in
 * @param router route for routing between pages
 * @returns Toast list used for showing errors, messages to users
*/

export async function getClasses(setClasses: Dispatch<SetStateAction<Class[]>>, uriPath: string, router: ImperativeRouter): Promise<Toast[]> {
    const response = axios.get(`${BASE_URL}/api/class/${uriPath}`, {
        headers: {
            "Session": auth.session
        }
    })
    .then((res: AxiosResponse) => {
        const { classes } = res.data;

        setClasses(classes);

        return resHandler(res);
    })
    .catch((err: AxiosError) => {
        return errHandler(err, router);
    });

    return response;
}