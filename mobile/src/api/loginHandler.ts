import { handleAuth } from "@/hooks/useAuth";
import Toast from "@/interfaces/toast";
import { LoginUserData } from "@/interfaces/userData";
import axios, { AxiosError, AxiosResponse } from "axios";

/**
 * This function gets the user login data then pass it to validation, if everything correct it sends it to server
 * 
 * @param data inclues a identifier: username or email, and a password
 * @returns Error list used for showing errors to users
 */

export function login(data: LoginUserData){
    const response = validate(data);
    if(response.length !== 0) return response;

    axios.post(`${process.env.BASE_URL!}/auth/login`, {
        body: data
    })
    .then((res: AxiosResponse) => handleAuth(res))
    .catch((err: AxiosError) => console.log(err));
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