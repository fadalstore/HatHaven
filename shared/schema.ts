import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const hats = pgTable("hats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(), // fedora, panama, beanie, cap
  materials: json("materials").$type<string[]>().notNull().default([]),
  colors: json("colors").$type<string[]>().notNull().default([]),
  sizes: json("sizes").$type<string[]>().notNull().default([]),
  imageUrl: text("image_url").notNull(),
  additionalImages: json("additional_images").$type<string[]>().notNull().default([]),
  inStock: integer("in_stock").notNull().default(1),
  featured: integer("featured").notNull().default(0), // 1 for featured, 0 for not
});

export const insertHatSchema = createInsertSchema(hats).omit({
  id: true,
});

export type InsertHat = z.infer<typeof insertHatSchema>;
export type Hat = typeof hats.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
