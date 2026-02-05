"use server"

import { db } from "@/db"
import { participations } from "@/db/schema/needs"
import { getServerSession } from "@/lib/auth/get-session"
import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function participerAuBesoin(needId: string) {
    const session = await getServerSession()

    if (!session) {
        return { error: "Non authentifié" }
    }

    const existing = await db.query.participations.findFirst({
        where: and(
            eq(participations.needId, needId),
            eq(participations.userId, session.user.id)
        ),
    })

    if (existing) {
        return { error: "Vous participez déjà" }
    }

    await db.insert(participations).values({
        needId,
        userId: session.user.id,
    })

    revalidatePath("/")
    return { success: true }
}