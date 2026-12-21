import { Router } from "express";
import { createClass, inviteToClass } from "../controllers/classController";
import { hasRole } from "../middlewares/authMiddleware";

const router = Router();

router.post("/create", hasRole(["teacher"]), createClass);
router.post("/invite", hasRole(["teacher"]), inviteToClass)

export default router;