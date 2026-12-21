import type { NextFunction, Request, Response } from "express";
import { classService, invitationService, userService } from "../services";
import { BadRequestError } from "../errors";

export async function getClassID(req: Request, res: Response, next: NextFunction) {
    const { teacherName, className } = req.body;

    if (!teacherName) throw new BadRequestError("The name of the teacher is not provided.");
    if (!className) throw new BadRequestError("The name of the class is not provided.");
        
    const teacherResponse = await userService.getUser(teacherName);
    if (!teacherResponse || teacherResponse.dataValues.role === "student") 
        throw new BadRequestError("There is no teacher with this username.");
        
    const teacherID = teacherResponse.dataValues.ID;

    const classResponse = await classService.getClass(className, teacherID);
    if (!classResponse) 
        throw new BadRequestError("There is no class with this name under this teacher.");

    res.locals.classID = classResponse.dataValues.ID;

    return next();
}