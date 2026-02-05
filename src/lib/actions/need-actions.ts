"use server"

import { db } from "@/db"
import { needs } from "@/db/schema/needs"
import { getServerSession } from "@/lib/auth/get-session"
import { createNeedSchema } from "@/lib/validations/need"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createNeed(data: unknown) {
    const session = await getServerSession()

    if (!session) {
        redirect("/signin")
    }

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
    redirect("/?success=true")
}