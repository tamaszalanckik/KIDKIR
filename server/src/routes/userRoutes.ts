import { Router } from "express";
import { getUserDetails } from "../controllers/userController";

const router = Router();

router.get("/details", getUserDetails);

export default router;