import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import logger from "../config/logger";
import UserService from "../services/users.service";
import { createUserSchema, userIdSchema, updateUserSchema } from "../validation/user.validation";
import { formatValidationError } from "../utils/validation.format";

export default class UserController {

  static async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const validationResult = createUserSchema.safeParse(req.body);

      if (!validationResult.success) {
        return res.status(400).json({
          error: "validation error",
          details: formatValidationError(validationResult.error)
        });
      }

      const { firstName, lastName, email, password } = validationResult.data;

      const hashedPassword = await bcrypt.hash(password, 12);

      const user = await UserService.createUser({ firstName, lastName, email, password: hashedPassword });

      return res.status(201).json({
        code: 201,
        message: "User created successfully",
        data: user
      });

    } catch (error) {
      const e = error as Error;
      logger.error("create user error", e);

      // Duplicate email
      if ((e as any).code === "P2002") {
        return res.status(409).json({ error: "Un compte existe déjà avec cet email." });
      }

      return res.status(500).json({
        error: e.message
      });
    }
  }

  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const users = await UserService.getUsers();
      res.status(200).json(users);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  //methode fait mise a jour
  static async update(req: Request, res: Response): Promise<void> {
    try {
      // Validation de l'ID passé en paramètre
      const idValidation = userIdSchema.safeParse({ id: req.params.id });
      if (!idValidation.success) {
        res.status(400).json({
          error: "validation error",
          details: formatValidationError(idValidation.error)
        });
        return;
      }
      const id = idValidation.data.id;

      // Validation du body de mise à jour (autorise uniquement le nom facultatif)
      const bodyValidation = updateUserSchema.safeParse(req.body);
      if (!bodyValidation.success) {
        res.status(400).json({
          error: "validation error",
          details: formatValidationError(bodyValidation.error)
        });
        return;
      }
      const updateData = bodyValidation.data;

      const user = await UserService.updateUser(id, updateData);

      res.status(200).json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // methode pour supprimer
  static async delete(req: Request, res: Response): Promise<void> {
    try {
      // Validation de l'ID passé en paramètre
      const idValidation = userIdSchema.safeParse({ id: req.params.id });
      if (!idValidation.success) {
        res.status(400).json({
          error: "validation error",
          details: formatValidationError(idValidation.error)
        });
        return;
      }
      const id = idValidation.data.id;

      await UserService.deleteUser(id);

      res.status(200).json({
        message: "Utilisateur supprimé avec succès"
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}