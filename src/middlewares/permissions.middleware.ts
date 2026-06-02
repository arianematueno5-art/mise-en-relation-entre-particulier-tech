import { NextFunction, Request, Response } from "express";

type UserRole = "PARTICULIER" | "TECHNICIAN" | "ADMINISTRATOR";

type AuthenticatedRequest = Request & {
  user?: {
    id?: string;
    email?: string;
    role?: UserRole;
  };
};

export const requireRoles =
  (...allowedRoles: UserRole[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const request = req as AuthenticatedRequest;
    const userRole = request.user?.role;

    if (!userRole) {
      return res.status(401).json({
        message: "Utilisateur non authentifie",
      });
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: "Permissions insuffisantes",
      });
    }

    next();
  };

export const requireAdmin = requireRoles("ADMINISTRATOR");
export const requireTechnician = requireRoles("TECHNICIAN");
export const requireParticulier = requireRoles("PARTICULIER");
