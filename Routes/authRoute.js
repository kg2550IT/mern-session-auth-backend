import { Router } from "express";
import { registerController } from "../Controller/registerController.js";
import { loginContoller } from "../Controller/loginContoller.js";
import { verifyUserController } from "../Controller/verifyUserController.js";

const router = Router();

router.post("/api/auth/register", registerController);
router.post("/api/auth/login", loginContoller);
router.get("/api/auth/me", verifyUserController);

export default router;