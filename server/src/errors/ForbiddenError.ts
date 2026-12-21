import { AppError } from "./AppError";

export class ForbiddenError extends AppError {
    constructor(
        message = "This user does not have the required role.",
        options = {},
    ) {
        super(message, {
            ...options,
            status: 403,
            isOperational: true,
        });
    }
}
