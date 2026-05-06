
import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const meals = pgTable("meals", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(), // for friendly URLs
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
  // Nutrition
  calories: integer("calories").notNull(),
  protein: integer("protein").notNull(), // in grams
  carbs: integer("carbs").notNull(),     // in grams
  fat: integer("fat").notNull(),         // in grams
  // Meta
  prepTime: integer("prep_time").notNull(), // in minutes
  difficulty: text("difficulty").notNull(), // 'Easy', 'Medium', 'Hard'
  servings: integer("servings").notNull(),
  // Content
  ingredients: jsonb("ingredients").notNull().$type<string[]>(),
  steps: jsonb("steps").notNull().$type<string[]>(),
  flavorTip: text("flavor_tip"),
  nutritionDisclaimer: text("nutrition_disclaimer"),
  // Categorization (for matching)
  tags: jsonb("tags").$type<string[]>(), 
});

// For saving favorites/history (optional for MVP but good to have structure)
export const savedMeals = pgTable("saved_meals", {
  id: serial("id").primaryKey(),
  mealId: integer("meal_id").notNull(), // Simple reference, foreign key constraint can be added if needed
  savedAt: text("saved_at").default("CURRENT_TIMESTAMP"), // ISO string
});

// === SCHEMAS ===

export const insertMealSchema = createInsertSchema(meals);
export const insertSavedMealSchema = createInsertSchema(savedMeals);

// === EXPLICIT TYPES ===

export type Meal = typeof meals.$inferSelect;
export type InsertMeal = z.infer<typeof insertMealSchema>;
export type SavedMeal = typeof savedMeals.$inferSelect;

// Request types
export type CreateSavedMealRequest = { mealId: number };

// Response types
export type MealResponse = Meal;
export type SavedMealResponse = SavedMeal;
