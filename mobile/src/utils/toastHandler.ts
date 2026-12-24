import { resetAuth } from "@/hooks/useAuth";
import Toast from "@/interfaces/toast";
import { AxiosError, AxiosResponse } from "axios";
import { ImperativeRouter } from "expo-router";

/**
 * This function gets the response from server, gets message and detail then saves into a Toast object
 * 
 * @param res successful response
 * @returns Toast array
 */

export function resHandler(res: AxiosResponse): Toast[]{
    const { message = "", detail = "" } = res.data;

    const toast: Toast = {
        message,
        detail,
        type: "success"
    }
    
    return [toast];
}

/**
 * This function gets an error from server or axios, creates a Toast object and saves the detail
 * 
 * @param err s response
 * @param router routing if users authentication expires it redirects to login / registration
 * @returns Toast array
 */

export function errHandler(err: AxiosError, router: ImperativeRouter): Toast[]{
    const toast: Toast = {
        message: "",
        detail: "",
        type: "error"
    };

    if(err.response){
        toast.message = err.message;
    }
    else if(err.request){
        toast.message = "No response";
    }
    else{
        toast.message = err.message;
    }

    if (err.status === 401) {
        resetAuth();
        setTimeout(() => {
            router.push("/");
        });
    }

    return [toast];
}