import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User profile schema
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name").notNull(),
  age: integer("age"),
  profileImage: text("profile_image"),
  profileCompletion: integer("profile_completion").default(0),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  profileCompletion: true,
});

// Health categories schema
export const healthCategories = pgTable("health_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
});

export const insertHealthCategorySchema = createInsertSchema(healthCategories).omit({
  id: true,
});

// Health insights schema
export const healthInsights = pgTable("health_insights", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(), // 'info', 'warning', etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertHealthInsightSchema = createInsertSchema(healthInsights).omit({
  id: true,
  createdAt: true,
});

// Chat messages schema
export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  content: text("content").notNull(),
  sender: text("sender").notNull(), // 'user' or 'ai'
  timestamp: timestamp("timestamp").defaultNow(),
  metadata: jsonb("metadata"), // For recommendations, info cards, etc.
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type HealthCategory = typeof healthCategories.$inferSelect;
export type InsertHealthCategory = z.infer<typeof insertHealthCategorySchema>;

export type HealthInsight = typeof healthInsights.$inferSelect;
export type InsertHealthInsight = z.infer<typeof insertHealthInsightSchema>;

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
