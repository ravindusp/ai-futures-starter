import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// Your app's data lives here. Add tables, run `npm run db:generate`, commit the migration.
export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// Used by the seed script so it only seeds once.
export const meta = pgTable("meta", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
