import { Router } from "express";
import UserController from "../controllers/users.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// All user management routes require authentication
router.post("/create-user", authMiddleware as any, UserController.createUser);
router.get("/", authMiddleware as any, UserController.getAll);
router.put("/:id", authMiddleware as any, UserController.update);
router.delete("/:id", authMiddleware as any, UserController.delete);

export default router;
