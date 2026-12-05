import { AppError } from "./AppError";

export class DBError extends AppError {
    constructor(error: Error, message = "Unexpected database error occured!"){
        if(error.message) message += "\n" + error.message;
                    
        super(message, {
                status: 500,
                isOperational: true
        });
    }
}