import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().min(5, "Le titre doit contenir au moins 5 caracteres"),
  content: z.string().min(10, "Le contenu doit contenir au moins 10 caracteres"),
  id: z
    .number()
    .int("L'identifiant auteur doit etre un entier")
    .positive("L'identifiant auteur doit etre positif"),
});
