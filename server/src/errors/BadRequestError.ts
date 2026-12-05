import { AppError } from "./AppError";

export class BadRequestError extends AppError
{
    constructor(message = "Bad Request", options = {})
    {
        super(message, 
        {
            ...options,
            status: 400,
            isOperational: true
        });
    }
}