import { z } from "zod";

export const recruitmentSchema = z.object({
  firstName: z
    .string()
    .min(1, "Le prénom est requis")
    .max(100, "Trop long"),
  lastName: z
    .string()
    .min(1, "Le nom est requis")
    .max(100, "Trop long"),
  gender: z.enum(["M", "F"], { required_error: "Le sexe est requis" }),
  dateOfBirth: z.string().min(1, "La date de naissance est requise"),
  phone: z
    .string()
    .min(6, "Numéro trop court")
    .max(30, "Trop long"),
  whatsapp: z.string().max(30, "Trop long").optional().or(z.literal("")),
  email: z
    .string()
    .min(1, "L'email est requis")
    .email("Email invalide"),
  address: z.string().max(300, "Trop long").optional().or(z.literal("")),
  city: z.string().max(100, "Trop long").optional().or(z.literal("")),
  country: z.string().max(100, "Trop long").optional().or(z.literal("")),

  educationLevel: z.string().min(1, "Le niveau d'études est requis"),
  school: z.string().max(200, "Trop long").optional().or(z.literal("")),
  fieldOfStudy: z.string().max(200, "Trop long").optional().or(z.literal("")),
  graduationYear: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || (Number(val) >= 1950 && Number(val) <= new Date().getFullYear()),
      "Année invalide",
    ),

  previousJob: z.string().max(200, "Trop long").optional().or(z.literal("")),
  company: z.string().max(200, "Trop long").optional().or(z.literal("")),
  duration: z.string().max(100, "Trop long").optional().or(z.literal("")),
  skills: z.string().optional().or(z.literal("")),

  churchName: z
    .string()
    .min(1, "Le nom de l'église est requis")
    .max(200, "Trop long"),
  pastorName: z.string().max(200, "Trop long").optional().or(z.literal("")),
  yearsInChurch: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || Number(val) >= 0,
      "Valeur invalide",
    ),
  currentMinistry: z.string().max(200, "Trop long").optional().or(z.literal("")),

  desiredPosition: z
    .string()
    .min(1, "Le poste souhaité est requis")
    .max(200, "Trop long"),
  motivation: z
    .string()
    .min(10, "La motivation doit contenir au moins 10 caractères")
    .max(5000, "Trop long"),
  availability: z.string().max(200, "Trop long").optional().or(z.literal("")),
  additionalInfo: z.string().max(2000, "Trop long").optional().or(z.literal("")),
});

export type RecruitmentFormData = z.infer<typeof recruitmentSchema>;
