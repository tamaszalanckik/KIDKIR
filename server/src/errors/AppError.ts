export class AppError extends Error {
    status;
    isOperational;
    details;

    constructor(
        message = "Internal Server Error",
        { status = 500, isOperational = true, details = {} } = {},
    ) {
        super(message);
        this.status = status;
        this.isOperational = isOperational;
        this.details = details;
        this.name = this.constructor.name;

        if (process.env.NODE_ENV !== "production")
            Error.captureStackTrace(this, this.constructor);
    }
}
