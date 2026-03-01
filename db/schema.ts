import { pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";


export const blogType = pgTable('blogs', {
    id: uuid().primaryKey().defaultRandom(),
    title: varchar({ length: 80 }).notNull(),
    body: text().notNull(),
    orgId: text().notNull()
})

export type createBlogType = typeof blogType.$inferInsert
export type SelectBlogType = typeof blogType.$inferSelect

