import { z } from "zod";

export const createAdSchema = z.object({
  title: z.string().trim().min(1, "Le titre est obligatoire").max(100, "100 caractères maximum"),
  description: z.string().trim().min(1, "La description est obligatoire"),
  price: z.coerce.number().positive("Le prix doit être positif"), // multipart : arrive en texte
  photo: z.string().optional(),
});

export const createUserSchema = z.object({
  name: z.string().trim().min(1, "Le nom est obligatoire"),
  email: z.string().trim().toLowerCase().pipe(z.email("L'email est invalide")),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .max(128, "128 caractères maximum"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("L'email est invalide")),
  password: z.string().min(1, "Le mot de passe est obligatoire"),
});
