import { Class } from "@/interfaces/class";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { auth } from "@/hooks/useAuth";

export async function getClasses(): Promise<Class[]> {
    const response = axios.get(`${BASE_URL}/classes`, {
        headers: {
            "Session": auth.session
        }
    })
    .then((res: AxiosResponse) => {
        const { classes } = res.data;

        if (classes.length == 0) {
            return new Array<Class>();
        }

        return classes;
    })
    .catch((err: AxiosError) => {
        return new Array<Class>();
    });

    return response;
}