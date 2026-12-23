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

    const teacherResponse = await userService.getUserFromID(teacherID);
    const teacherName = teacherResponse.dataValues.username;

    return res.status(200).json({ message : "Invitation sent.", to : studentIdentifier, into : className, from : teacherName });
}

export async function acceptInvitation(req:Request, res:Response, next:NextFunction) {
    const studentID = res.locals.userID;
    const classID = res.locals.classID;

    const invitationResponse = await invitationService.acceptInvitation(classID, studentID);
    if(invitationResponse === 0) throw new BadRequestError("There is no invitation to this usr into this class");
    
    return res.status(200).json({ message : "Invitation accepted." });
}

export async function declineInvitation(req:Request, res:Response, next:NextFunction) {
    const studentID = res.locals.userID;
    const classID = res.locals.classID;

    const invitationResponse = await invitationService.declineInvitation(classID, studentID);

    if(invitationResponse === 0) throw new BadRequestError("There is no invitation to this usr into this class");
    return res.status(200).json({ message : "Invitation declined." });
}

export async function getClassDetails(req:Request, res:Response, next:NextFunction) {
    const classID = res.locals.classID;

    const response = await classService.getClassDetails(classID);
    return res.status(200).json(response);
}

export async function getAttendedClasses(req:Request, res:Response, next:NextFunction) {
    const studentID = res.locals.userID;

    const response = await classService.getAttendedClasses(studentID);
    return res.status(200).json(response);
}

export async function getPendingClasses(req:Request, res:Response, next:NextFunction) {
    const studentID = res.locals.userID;

    const response = await classService.getPendingClasses(studentID);
    return res.status(200).json(response);
}

export async function getTeachedClasses(req:Request, res:Response, next:NextFunction) {
    const teacherID = res.locals.userID;

    const response = await classService.getTeachedClasses(teacherID);
    return res.status(200).json(response);
}