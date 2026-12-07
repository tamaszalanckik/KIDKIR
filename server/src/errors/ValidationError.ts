import { AppError } from "./AppError";

export class ValidationError extends AppError {
    constructor(message = "Validation error.", options = {}) {
        super(message, {
            ...options,
            status: 400,
            isOperational: true,
        });
    }
}
