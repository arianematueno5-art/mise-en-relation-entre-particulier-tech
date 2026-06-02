import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.service";
import logger from "../config/logger";
import {
  loginSchema,
  refreshTokenSchema,
  registerSchema,
  resendActivationSchema,
} from "../validation/auth.validation";
import { setAuthCookies } from "../utils/cookies";
import { formatValidationError } from "../utils/validation.format";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = registerSchema.safeParse(req.body);

      if (!validatedData.success) {
        return res.status(400).json({
          error: "validation error",
          details: formatValidationError(validatedData.error),
        });
      }

      const result = await AuthService.register(validatedData.data);

      return res.status(201).json({
        message: "Compte cree",
        user: result.user,
        activationUrl: result.activationUrl,
      });
    } catch (error) {
      const e = error as Error;
      logger.error("register error", e);

      if (e.message === "Utilisateur existe deja") {
        return res.status(409).json({ code:"UTILISATEUR_DEJA_EXISTE", error: "Cet utilisateur existe deja" });
      }

      next(e);
    }
  }

  static async activate(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.params;

      await AuthService.activateAccount(token as string);

      return res.status(200).json({
        message: "Compte active",
      });
    } catch (error) {

      const e = error as Error;
      logger.error("activate error", e);

      if (e.message === "Token invalide") {
        return res.status(400).json({code:"TOKEN_INVALIDE", error:"Ce token est invalide" });
      }
      if (e.message === "Token deja utilise") {
        return res.status(400).json({code:"TOKEN_DEJA_UTILISE", error:"Ce token a deja ete utilise" });
      }
      if (e.message === "Token expire") {
        return res.status(400).json({code:"TOKEN_EXPIRE", error:"Ce token a expire" });
      }

      next(e);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = loginSchema.safeParse(req.body);

      if (!validatedData.success) {
        return res.status(400).json({
          error: "validation error",
          details: formatValidationError(validatedData.error),
        });
      }

      const { accessToken, refreshToken, user } =
        await AuthService.login(validatedData.data);

      setAuthCookies(res, accessToken, refreshToken);

      return res.status(200).json({
        message: "Connexion reussie",
        user,
      });
    } catch (error) {

      const e = error as Error;
      logger.error("login error", e);

      if (e.message === "Utilisateur introuvable") {
        return res.status(404).json({ code:"UTILISATEUR_NON_TROUVE", error: "Cet utilisateur n'existe pas" });
      }
      if (e.message === "Compte non verifie") {
        return res.status(403).json({ code:"COMPTE_NON_VERIFIE", error: e.message });
      }
      if (e.message === "Mot de passe incorrect") {
        return res.status(401).json({ code:"MDP_INCORRECT", error: "ce mot de passe est incorrect" });
      }

      next(e);
    }
  }

  static async resendActivation(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = resendActivationSchema.safeParse(req.body);

      if (!validatedData.success) {
        return res.status(400).json({
          error: "validation error",
          details: formatValidationError(validatedData.error),
        });
      }

      const result = await AuthService.resendActivation(validatedData.data.email);

      return res.status(200).json({
        message: "Email d'activation renvoye",
        activationUrl: result.activationUrl,
      });
    } catch (error) {
      const e = error as Error;
      logger.error("resend activation error", e);

      if (e.message === "Utilisateur introuvable") {
        return res.status(404).json({ code:"UTILISATEUR_NON_TROUVE", error: "Cet utilisateur n'existe pas" });
      }
      if (e.message === "Compte deja active") {
        return res.status(400).json({ code:"COMPTE_DEJA_ACTIVE", error: "Ce compte est deja active" });
      }

      next(e);
    }
  }

  static async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const tokenFromCookie = req.cookies?.refreshToken;
      const tokenFromBody = req.body?.refreshToken;

      const validatedData = refreshTokenSchema.safeParse({
        refreshToken: tokenFromCookie || tokenFromBody,
      });

      if (!validatedData.success) {
        return res.status(400).json({
          error: "validation error",
          details: formatValidationError(validatedData.error),
        });
      }

      const { accessToken, refreshToken, user } =
        await AuthService.refresh(validatedData.data.refreshToken);

      setAuthCookies(res, accessToken, refreshToken);

      return res.status(200).json({
        message: "Token renouvele",
        user,
      });
    } catch (error) {
      const e = error as Error;
      logger.error("refresh error", e);

      if (e.message === "Utilisateur introuvable") {
        return res.status(404).json({code:"UTILISATEUR_NON_TROUVE", error:"cet utilisateur n'existe pas" });
      }

      next(e);
    }
  }
}
