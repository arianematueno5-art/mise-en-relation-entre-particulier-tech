import { z } from "zod";

export const registerSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est obligatoire")
    .email("Adresse email invalide")
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(1, "Le mot de passe est obligatoire")
    .min(8, "Le mot de passe doit contenir au moins 8 caracteres")
    .max(50, "Le mot de passe est trop long"),
  confirmPassword: z
      .string()
      .min(1, "La confirmation du mot de passe est obligatoire"),
  firstName: z
    .string()
    .min(1, "Le prenom est obligatoire")
    .min(2, "Le prenom doit contenir au moins 2 caracteres")
    .max(100)
    .trim(),
  lastName: z
    .string()
    .min(1, "Le nom est obligatoire")
    .min(2, "Le nom doit contenir au moins 2 caracteres")
    .max(100)
    .trim(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est obligatoire")
    .email("Adresse email invalide")
    .trim()
    .toLowerCase(),
  password: z.string().min(1, "Le mot de passe est obligatoire").min(6, "Mot de passe invalide"),
});

export const activateAccountSchema = z.object({
  token: z.string().min(1, "Le token est obligatoire").min(10, "Token invalide"),
});

export const resendActivationSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est obligatoire")
    .email("Adresse email invalide")
    .trim()
    .toLowerCase(),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, "Refresh token manquant"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ActivateAccountInput = z.infer<typeof activateAccountSchema>;
export type ResendActivationInput = z.infer<typeof resendActivationSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
