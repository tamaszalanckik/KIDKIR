import { RegistUserData } from "@/interfaces/userData";
import Toast from "@/interfaces/toast";
import { emailSchema, passwordSchema, usernameSchema } from "@/schemas/userSchema";
import axios, { AxiosError, AxiosResponse } from "axios";
import { handleAuth } from "@/hooks/useAuth";
import { errHandler, resHandler } from "@/utils/toastHandler";
import { BASE_URL } from "./base";
import { ImperativeRouter } from "expo-router";

/**
 * This function gets the user registration data then pass it to validation, if everything correct it sends it to server, then redirects to classes
 * 
 * @param data includes: username, email, password, and a password confiramtion
 * @param router route for routing between pages
 * @returns Toast list used for showing errors, messages to users
 */

export async function regist(data: RegistUserData, router: ImperativeRouter): Promise<Toast[]>{
    const errors = validate(data);
    if(errors.length !== 0) return errors;

    const response = axios.post(`${BASE_URL}/api/auth/register`, data)
    .then((res: AxiosResponse) => {
        handleAuth(res);

        router.push("/");

        return resHandler(res);
    })
    .catch((err: AxiosError) => {
        return errHandler(err, router);
    });

    return response;
}

/**
 * This function validates the registration datas
 * username: validates it only accepts english and hungarian upper or lower case letters numbers special characters: [' ', '_', '.', '-'] and the username is between 8 and 20 characters long
 * email: validates if the email format is correct
 * password: validates that is it longer than 12 character and less than 100, validates that it has upper, lower case letter, number and special character in it.
 * confirm password: validates it is the same as the password
 * 
 * @param data includes: username, email, password, and a password confirmation
 * @returns Error list that includes the error that the user made and it returns it to shows it as a toast
 */

function validate(data: RegistUserData): Toast[]{
    const errors: Toast[] = [];

    const { username, email, password, confirmPassword } = data;

    if(!username || username.trim() === "" || !usernameSchema.safeParse(username).success) {
        errors.push({
            message: "Not a valid username",
            detail: "Must be between 8 and 20 character, only english and hungarian letters",
            type: "error"
        });
    }

    if(!email || email.trim() === "" || !emailSchema.safeParse(email).success){
        errors.push({
            message: "Not a valid email address",
            detail: "",
            type: "error"
        });
    }

    if(!password || password.trim() === "" || !passwordSchema.safeParse(password).success){
        errors.push({
            message: "Not a valid password",
            detail: "Must be longer than 12 characters number, upper, lower and special characters",
            type: "error"
        });
    }

    if(password !== confirmPassword){
        errors.push({
            message: "Passwords not matching",
            detail: "",
            type: "error"
        });
    }

    return errors;
}