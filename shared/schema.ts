import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  content: text("content").notNull(),
  sender: text("sender").notNull(), // 'user' or 'assistant'
  language: text("language").default('en'),
  isVoiceInput: boolean("is_voice_input").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const voiceFeedback = pgTable("voice_feedback", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  messageId: varchar("message_id").references(() => messages.id),
  isAccurate: boolean("is_accurate").notNull(),
  language: text("language").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  content: true,
  sender: true,
  language: true,
  isVoiceInput: true,
});

export const insertVoiceFeedbackSchema = createInsertSchema(voiceFeedback).pick({
  messageId: true,
  isAccurate: true,
  language: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type VoiceFeedback = typeof voiceFeedback.$inferSelect;
export type InsertVoiceFeedback = z.infer<typeof insertVoiceFeedbackSchema>;

// Export chat models for OpenAI integration
export * from "./models/chat";
