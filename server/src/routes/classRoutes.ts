import { Router } from "express";
import { createClass } from "../controllers/classController";
import { hasRole } from "../middlewares/authMiddleware";

const router = Router();

router.post("/create", hasRole(["teacher"]), createClass);

export default router;