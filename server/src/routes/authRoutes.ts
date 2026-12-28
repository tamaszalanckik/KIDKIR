import { Router } from "express";
const router = Router();

import { login, logout, register, validation } from "../controllers/authController";
import { isActive } from "../middlewares/authMiddleware";

router.post("/login", login);
router.post("/logout", isActive, logout);
router.post("/register", register);
router.get("/validation", isActive, validation)

export default router;
