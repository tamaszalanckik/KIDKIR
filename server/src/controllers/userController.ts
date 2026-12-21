import type { NextFunction, Request, Response } from "express";
import { userService } from "../services";

export async function getUserDetails(req:Request, res:Response, next:NextFunction) {
    const response = await userService.getUserDetails(res.locals.userID);
    const details = response.dataValues;

    return res.status(200).json(details);
}