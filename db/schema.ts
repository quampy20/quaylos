import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const quoteRequests=sqliteTable("quote_requests",{
  id:integer("id").primaryKey({autoIncrement:true}),
  name:text("name").notNull(),
  email:text("email").notNull(),
  business:text("business").notNull().default(""),
  projectType:text("project_type").notNull(),
  budget:text("budget").notNull(),
  description:text("description").notNull(),
  createdAt:text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
