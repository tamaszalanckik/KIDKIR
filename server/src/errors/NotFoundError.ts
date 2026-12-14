import { AppError } from "./AppError";

export class NotFoundError extends AppError {
    constructor(
        message = "The specified resource can not be found",
        options = {},
    ) {
        super(message, {
            ...options,
            status: 404,
            isOperational: true,
        });
    }
}
