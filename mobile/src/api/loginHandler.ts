import UserData from "@/interfaces/userData";
import axios from "axios";

export function login(data: UserData){
    const valid = validate(data);

    if(!valid) return;

    axios.post(`${process.env.BASE_URL!}/login`, {
        body: data
    })
    .then((res) => console.log(res))
    .catch((err) => console.log(err));
}

function validate(data: UserData): boolean{


    return true;
}