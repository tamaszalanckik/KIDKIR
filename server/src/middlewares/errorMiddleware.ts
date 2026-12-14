import type { NextFunction, Request, Response } from "express";
import { NotFoundError, AppError } from "../errors";

function notFound(req: Request, res: Response, next: NextFunction) {
    throw new NotFoundError();
}

function showError(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction,
) {
    if (!(error instanceof AppError)) {
        error = new AppError("Unexpected server error occured", {
            details: { message: error.message },
        });
    }

    const appError = error as AppError;

    res.status(appError.status).json({
        ...appError,
        message : appError.message
    });
}

export default [notFound, showError];
