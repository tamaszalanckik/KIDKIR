import type { NextFunction, Request, Response } from "express";

export function createClass(req:Request, res:Response, next:NextFunction) {
    return res.status(200).send("elértem idáig");
}