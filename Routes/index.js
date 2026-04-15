import { Router } from "express";
import authRoutes from "./authRoute.js";
import protectedRoutes from "./protectedRoute.js";

const router = Router();

router.use(authRoutes);
router.use(protectedRoutes);

export default router;