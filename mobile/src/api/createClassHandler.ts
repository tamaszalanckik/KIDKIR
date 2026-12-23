import Toast from "@/interfaces/toast";
import { classNameSchema } from "@/schemas/classSchema";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";
import { auth } from "@/hooks/useAuth";
import { errHandler, resHandler } from "@/utils/toastHandler";

/**
 * This function makes a post request for creating classes, after validation
 * 
 * @param className gets a class name
 * @returns Toast list used for showing errors, messages to users
 */

export async function createClass(className: string): Promise<Toast[]>{
    const errors = validate(className);
    if(errors.length !== 0) return errors;

    const response = axios.post(`${BASE_URL}/class/create`, 
        {
            name: className
        },
        {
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

/**
 * This function validates class name
 * className: must be between 4 and 25 character long and only use hungarian or english characters
 * 
 * @param className 
 * @returns Error list that includes the error that the user made and it returns it to shows it as a toast
 */

function validate(className: string): Toast[]{
    const errors: Toast[] = [];

    if(!className || className.trim() === "" || !classNameSchema.safeParse(className).success) {
        errors.push({
            message: "Invalid class name",
            detail: "Must be between 4 and 25 character, only english and hungarian letters",
            type: "error"
        });
    }

    return errors;
}