import { RegistUserData } from "@/interfaces/userData";
import Error from "@/interfaces/error";
import { emailSchema, passwordSchema } from "@/schemas/userSchema";
import axios, { AxiosError, AxiosResponse } from "axios";
import { handleAuth } from "@/hooks/useAuth";

export function regist(data: RegistUserData){
    const response = validate(data);
    if(response.length === 0) return response;

    axios.post(`${process.env.BASE_URL!}/auth/register`, {
        body: data
    })
    .then((res: AxiosResponse) => handleAuth(res))
    .catch((err: AxiosError) => console.log(err));
}

function validate(data: RegistUserData): Error[]{
    const errors: Error[] = [];

    const { username, email, password, confirmPassword } = data;

    if(!username || username.trim() === "" || username.trim().length < 8 || !username.match("/[a-zA-z0-9áéúőóüö _.-]{8,20}/")) {
        errors.push({
            message: "Not a valid username",
            detail: ""
        });
    }

    if(!email || email.trim() === "" || !emailSchema.safeParse(email).success){
        errors.push({
            message: "Not a valid email address",
            detail: ""
        });
    }

    if(!password || password.trim() === "" || !passwordSchema.safeParse(password).success){
        errors.push({
            message: "Not a valid password",
            detail: ""
        });
    }

    if(password !== confirmPassword){
        errors.push({
            message: "Passwords not matching",
            detail: ""
        });
    }

    return errors;
}