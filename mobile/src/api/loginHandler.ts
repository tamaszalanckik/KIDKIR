import Error from "@/interfaces/error";
import UserData from "@/interfaces/userData";
import { emailSchema, passwordSchema } from "@/schemas/userSchema";
import axios from "axios";

export function login(data: UserData){
    const response = validate(data);
    if(response.length !== 0) return response;

    axios.post(`${process.env.BASE_URL!}/login`, {
        body: data
    })
    .then((res) => console.log(res))
    .catch((err) => console.log(err));
}

function validate(data: UserData): Error[]{
    const errors: Error[] = [];
    const { username, emailAddress, password, passwordAgain } = data;

    if(!username || username.trim() === "" || username.trim().length < 8 || !username.match("/[a-zA-z0-9áéúőóüö _.-]{8,20}/")) {
        errors.push({
            message: "Not a valid username",
            detail: ""
        });
    }

    if(!emailAddress || emailAddress.trim() === "" || !emailSchema.safeParse(emailAddress).success){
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

    if(password !== passwordAgain){
        errors.push({
            message: "Passwords not matching",
            detail: ""
        });
    }

    return errors;
}