import { Router } from "express";
import { createClass, inviteToClass, acceptInvitation, declineInvitation, getClassDetails } from "../controllers/classController";
import { hasRole } from "../middlewares/authMiddleware";
import { getClassID } from "../middlewares/classMiddleware";

const router = Router();

router.post("/create", hasRole(["teacher"]), createClass);
router.post("/invite", hasRole(["teacher"]), inviteToClass);
router.patch("/invite/accept", hasRole(["student"]), getClassID, acceptInvitation);
router.delete("/invite/decline", hasRole(["student"]), getClassID,  declineInvitation);
router.get("/details", getClassID, getClassDetails);

export default router;