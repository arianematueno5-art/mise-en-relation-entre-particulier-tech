import {prisma} from "../lib/prisma";
import { RegisterInput, LoginInput } from "../interfaces/auth.interfaces";
import { hashPassword, comparePassword } from "../utils/bcrypt";
import { generateActivationToken } from "../utils/crypto";
import jwt from "jsonwebtoken";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/jwt";

import { MailService } from "./mail.service";

export class AuthService {
  static async register(data: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new Error("Utilisateur existe deja");
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
      },
    });

    const token = generateActivationToken();

    await prisma.activationToken.create({
      data: {
        token,
        userId: user.id,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    const activationUrl =
      `${process.env.CLIENT_URL}/activate/${token}`;

    await MailService.sendActivationMail(
      user.email,
      activationUrl
    );

    return {
      user,
      activationUrl,
    };
  }

  static async activateAccount(token: string) {
    const activationToken =
      await prisma.activationToken.findUnique({
        where: { token },
      });

    if (!activationToken) {
      throw new Error("Token invalide");
    }

    if (activationToken.used) {
      throw new Error("Token deja utilise");
    }

    if (activationToken.expiresAt < new Date()) {
      throw new Error("Token expire");
    }

    await prisma.user.update({
      where: {
        id: activationToken.userId,
      },
      data: {
        isVerified: true,
      },
    });

    await prisma.activationToken.update({
      where: {
        id: activationToken.id,
      },
      data: {
        used: true,
      },
    });
  }

  static async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!user) {
      throw new Error("Utilisateur introuvable");
    }

    if (!user.isVerified) {
      throw new Error("Compte non verifie");
    }

    const isPasswordValid = await comparePassword(
      data.password,
      user.password
    );

    if (!isPasswordValid) {
      throw new Error("Mot de passe incorrect");
    }

    const payload = {
      id: user.id,
      email: user.email,
    };

    const accessToken = generateAccessToken(payload);

    const refreshToken = generateRefreshToken(payload);

    await MailService.sendLoginAlertMail(
      user.email,
      user.firstName,
      new Date().toISOString()
    );

    return {
      accessToken,
      refreshToken,
      user,
    };
  }

  static async resendActivation(email: string) {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error("Utilisateur introuvable");
    }

    if (user.isVerified) {
      throw new Error("Compte deja active");
    }

    await prisma.activationToken.updateMany({
      where: {
        userId: user.id,
        used: false,
      },
      data: {
        used: true,
      },
    });

    const token = generateActivationToken();

    await prisma.activationToken.create({
      data: {
        token,
        userId: user.id,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    const activationUrl =
      `${process.env.CLIENT_URL}/activate/${token}`;

    await MailService.sendActivationMail(user.email, activationUrl);

    return { activationUrl };
  }

  static async refresh(refreshToken: string) {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET!
    ) as { id: string; email: string };

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user) {
      throw new Error("Utilisateur introuvable");
    }

    const payload = {
      id: user.id,
      email: user.email,
    };

    return {
      accessToken: generateAccessToken(payload),
      refreshToken: generateRefreshToken(payload),
      user,
    };
  }

  
}
