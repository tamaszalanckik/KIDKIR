import { Router } from "express";
import { createClass, inviteToClass, acceptInvitation, declineInvitation, getClassDetails, getAttendedClasses, getPendingClasses, getTeachedClasses } from "../controllers/classController";
import { hasRole, isActive } from "../middlewares/authMiddleware";
import { getClassID } from "../middlewares/classMiddleware";

const router = Router();

router.post("/create", isActive, hasRole(["teacher"]), createClass);
router.post("/invite", isActive, hasRole(["teacher"]), inviteToClass);
router.patch("/invite/accept", isActive, hasRole(["student"]), getClassID, acceptInvitation);
router.delete("/invite/decline", isActive, hasRole(["student"]), getClassID,  declineInvitation);
router.get("/details", getClassID, getClassDetails);

router.get("/attend", isActive, hasRole(["student"]), getAttendedClasses);
router.get("/pending", isActive, hasRole(["student"]), getPendingClasses);
router.get("/teach", isActive, hasRole(["teacher"]), getTeachedClasses);

export default router;