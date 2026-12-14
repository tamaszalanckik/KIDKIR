import { Router } from "express";
const router = Router();

import { login, logout, register } from "../controllers/authController";
import { isActive } from "../middlewares/authMiddleware";

router.post("/login", login);
router.post("/logout", isActive, logout);
router.post("/register", register);

export default router;
