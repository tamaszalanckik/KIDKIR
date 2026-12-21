import type { NextFunction, Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../errors";
import { classService, invitationService, userService } from "../services";

export async function createClass(req:Request, res:Response, next:NextFunction) {
    const { name } = req.body;

    if (!name) throw new BadRequestError("The name of the class is not provided.");

    const response = await classService.createClass(name, res.locals.userID);

    return res.status(200).json({ message : "Class is created", name : response.name });
}

export async function inviteToClass(req:Request, res:Response, next:NextFunction) {
    const { studentIdentifier, className } = req.body;
    const teacherID = res.locals.userID;

    if (!studentIdentifier) throw new BadRequestError("The student is not provided.");
    if (!className) throw new BadRequestError("The name of the class is not provided.");

    const studentResponse = await userService.getUser(studentIdentifier);
    if (!studentResponse || studentResponse.dataValues.role !== "student")
        throw new NotFoundError("There is no student with this identifier.");

    const studentID = studentResponse.dataValues.ID;

    const classResponse = await classService.getClass(className, teacherID);
    if (!classResponse)
        throw new NotFoundError("There is no class with this name under this teacher.");

    const classObject = classResponse.dataValues;
    const classID = classObject.ID;

    await invitationService.createInvitation(classID, studentID);

    return res.status(200).json({ message : "Invitation sent.", to : studentIdentifier, into : className });
}