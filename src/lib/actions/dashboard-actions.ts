"use server";

import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { db } from "@/db";
import { needs, participations } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

/* --- Need Management --- */

export async function markNeedAsCompleted(needId: string) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return { error: "Non autorisé" };

    await db.update(needs)
        .set({ statut: "Complet" })
        .where(and(eq(needs.id, needId), eq(needs.userId, session.user.id)));

    revalidatePath("/mon-espace");
    return { success: true };
}

export async function deleteNeed(needId: string) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return { error: "Non autorisé" };

    await db.delete(needs)
        .where(and(eq(needs.id, needId), eq(needs.userId, session.user.id)));

    revalidatePath("/mon-espace");
    return { success: true };
}

/* --- Participation Management --- */

export async function leaveNeed(needId: string) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return { error: "Non autorisé" };

    await db.delete(participations)
        .where(and(
            eq(participations.needId, needId),
            eq(participations.userId, session.user.id)
        ));

    revalidatePath("/mon-espace");
    return { success: true };
}
