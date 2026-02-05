import { z } from "zod"

export const createNeedSchema = z.object({
    titre: z.string().min(10, "Le titre doit contenir au moins 10 caractères").max(80, "Maximum 80 caractères"),
    description: z.string().min(30, "La description doit contenir au moins 30 caractères").max(500, "Maximum 500 caractères"),
    ville: z.enum(["Casablanca", "Marrakech", "Agadir", "Rabat", "Tanger"]),
    categorie: z.enum(["Nettoyage", "Aide Scolaire", "Dons Urgents"]),
    whatsapp: z.string().regex(/^\+212[0-9]{9}$/, "Format: +212XXXXXXXXX"),
})

export type CreateNeedInput = z.infer<typeof createNeedSchema>