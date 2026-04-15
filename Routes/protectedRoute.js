import { Router } from "express";
import { profileController } from "../Controller/profileController.js";
import { isAuthenticated } from "../Middlewares/authMiddleware.js";

const router = Router();

router.get("/api/profile", isAuthenticated, profileController);

export default router;