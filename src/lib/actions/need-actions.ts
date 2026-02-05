"use server"

import { db } from "@/db"
import { needs } from "@/db/schema/needs"
import { getServerSession } from "@/lib/auth/get-session"
import { createNeedSchema } from "@/lib/validations/need"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createNeed(data: unknown) {
    try {
        const session = await getServerSession()
        if (!session) return { error: "Vous devez être connecté" }

        const validated = createNeedSchema.parse(data)

        await db.insert(needs).values({
            titre: validated.titre,
            description: validated.description,
            ville: validated.ville,
            categorie: validated.categorie,
            whatsapp: validated.whatsapp,
            userId: session.user.id,
        })

        revalidatePath("/")
        return { success: true }
    } catch (err: any) {
        console.error("Create need error:", err)
        return { error: err.message || "Erreur lors de la création" }
    }
}