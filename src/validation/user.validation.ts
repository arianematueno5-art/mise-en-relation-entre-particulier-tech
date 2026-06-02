import { z } from "zod";

export const createUserSchema = z.object({
  firstName: z.string().min(1, "Le prenom est requis"),
  lastName: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Adresse email invalide").trim().toLowerCase(),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caracteres"),
});

export const userIdSchema = z.object({
  id: z.string().min(1, "L'identifiant est requis"),
});

export const updateUserSchema = z
  .object({
    firstName: z
      .string()
      .min(1, "Le prenom doit contenir au moins 1 caractere")
      .optional(),
    lastName: z
      .string()
      .min(1, "Le nom doit contenir au moins 1 caractere")
      .optional(),
    email: z.string().email("Adresse email invalide").trim().toLowerCase().optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "Aucune donnee de mise a jour fournie",
  });