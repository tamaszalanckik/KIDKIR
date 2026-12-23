import { handleAuth } from "@/hooks/useAuth";
import Toast from "@/interfaces/toast";
import { LoginUserData } from "@/interfaces/userData";
import { errHandler, resHandler } from "@/utils/toastHandler";
import axios, { AxiosError, AxiosResponse } from "axios";
import { BASE_URL } from "./base";

/**
 * This function gets the user login data then pass it to validation, if everything correct it sends it to server
 * 
 * @param data inclues a identifier: username or email, and a password
 * @returns Toast list used for showing errors, messages to users
 */

export async function login(data: LoginUserData): Promise<Toast[]>{
    const errors = validate(data);
    if(errors.length !== 0) return errors;

    const response = await axios.post(`${BASE_URL}/api/auth/login`, data)
    .then((res: AxiosResponse) => {
        handleAuth(res);

        return resHandler(res);
    })
    .catch((err: AxiosError) => {
        return errHandler(err);
    });

    return response;
}

/**
 * This function validates the login datas
 * identifier: validates if exits
 * password: validates if exits
 * 
 * @param data inclues a identifier: username or email, and a password
 * @returns Error list that includes the error that the user made and it returns it to shows it as a toast
 */

function validate(data: LoginUserData): Toast[]{
    const errors: Toast[] = [];
    const { identifier, password } = data;

    if(!identifier || identifier.trim() === ""){
        errors.push({
            message: "Please provide a username or email address",
            detail: "",
            type: "error"
        });
    }

    if(!password || password.trim() === ""){
        errors.push({
            message: "Please provide a password",
            detail: "",
            type: "error"
        });
    }

    return errors;
}