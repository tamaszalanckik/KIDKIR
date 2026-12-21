import type { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../errors";
import { classService } from "../services";

export async function createClass(req:Request, res:Response, next:NextFunction) {
    const { name } = req.body;

    if (!name) throw new BadRequestError("The name of the class is not provided.");

    const response = await classService.createClass(name, res.locals.userID);

    return res.status(200).json({ message : "Class is created", name : response.name });
}

export async function inviteToClass(req:Request, res:Response, next:NextFunction) {
    
}