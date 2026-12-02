import { auth, handleAuth } from "@/hooks/useAuth";
import Error from "@/interfaces/error";
import { LoginUserData } from "@/interfaces/userData";
import axios, { AxiosError, AxiosResponse } from "axios";

export function login(data: LoginUserData){
    const response = validate(data);
    if(response.length !== 0) return response;

    axios.post(`${process.env.BASE_URL!}/auth/login`, {
        body: data
    })
    .then((res: AxiosResponse) => handleAuth(res))
    .catch((err: AxiosError) => console.log(err));
}

function validate(data: LoginUserData): Error[]{
    const errors: Error[] = [];
    const { identifier, password } = data;

    if(!identifier || identifier.trim() === ""){
        errors.push({
            message: "Please provide a username or email address",
            detail: ""
        });
    }

    if(!password || password.trim() === ""){
        errors.push({
            message: "Please provide a password",
            detail: ""
        });
    }

    return errors;
}