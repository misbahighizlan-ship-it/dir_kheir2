import { pgTable, text, timestamp, uuid, pgEnum } from "drizzle-orm/pg-core";
import { user } from "./auth/user";
import { relations } from "drizzle-orm";

export const cityEnum = pgEnum("city", [
    "Casablanca",
    "Marrakech",
    "Agadir",
    "Rabat",
    "Tanger",
]);

export const categoryEnum = pgEnum("category", [
    "Nettoyage",
    "Aide Scolaire",
    "Dons Urgents",
]);

export const statusEnum = pgEnum("status", ["Ouvert", "Complet"]);

export const needs = pgTable("needs", {
    id: uuid("id").primaryKey().defaultRandom(),
    titre: text("titre").notNull(),
    description: text("description").notNull(),
    ville: cityEnum("ville").notNull(),
    categorie: categoryEnum("categorie").notNull(),
    whatsapp: text("whatsapp"),
    statut: statusEnum("statut").notNull().default("Ouvert"),
    userId: text("userId")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("createdAt").defaultNow(),
    updatedAt: timestamp("updatedAt")
        .defaultNow()
        .$onUpdate(() => new Date()),
});

export const participations = pgTable("participations", {
    id: uuid("id").primaryKey().defaultRandom(),
    needId: uuid("needId")
        .notNull()
        .references(() => needs.id, { onDelete: "cascade" }),
    userId: text("userId")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("createdAt").defaultNow(),
});

export const needsRelations = relations(needs, ({ one, many }) => ({
    user: one(user, {
        fields: [needs.userId],
        references: [user.id],
    }),
    participations: many(participations),
}));

export const participationsRelations = relations(participations, ({ one }) => ({
    need: one(needs, {
        fields: [participations.needId],
        references: [needs.id],
    }),
    user: one(user, {
        fields: [participations.userId],
        references: [user.id],
    }),
}));