
import { AuthController } from "../controllers/auth.controller";
import { Router } from "express";

const router = Router();

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.get("/activate/:token", AuthController.activate);
router.post("/resend-activation", AuthController.resendActivation);
router.post("/refresh", AuthController.refresh);

export default router;
