
import { db } from "./db";
import { meals, savedMeals, type Meal, type InsertMeal, type SavedMeal, type CreateSavedMealRequest } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Meals
  getMeals(): Promise<Meal[]>;
  getMeal(id: number): Promise<Meal | undefined>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  
  // Saved Meals
  getSavedMeals(): Promise<SavedMeal[]>; // In a real app, this would take a userId
  saveMeal(request: CreateSavedMealRequest): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getMeals(): Promise<Meal[]> {
    return await db!.select().from(meals);
  }

  async getMeal(id: number): Promise<Meal | undefined> {
    const [meal] = await db!.select().from(meals).where(eq(meals.id, id));
    return meal;
  }

  async createMeal(insertMeal: InsertMeal): Promise<Meal> {
    const [meal] = await db!.insert(meals).values(insertMeal).returning();
    return meal;
  }

  async getSavedMeals(): Promise<SavedMeal[]> {
    return await db!.select().from(savedMeals);
  }

  async saveMeal(request: CreateSavedMealRequest): Promise<void> {
    await db!.insert(savedMeals).values({
      mealId: request.mealId,
    });
  }

  async ping(): Promise<void> {
    await this.getMeals();
  }
}

export class MemoryStorage implements IStorage {
  private meals: Meal[] = [];
  private savedMeals: SavedMeal[] = [];
  private nextId = 1;

  async getMeals(): Promise<Meal[]> {
    return this.meals;
  }

  async getMeal(id: number): Promise<Meal | undefined> {
    return this.meals.find((meal) => meal.id === id);
  }

  async createMeal(insertMeal: InsertMeal): Promise<Meal> {
    const meal = { ...insertMeal, id: this.nextId++ } as Meal;
    this.meals.push(meal);
    return meal;
  }

  async getSavedMeals(): Promise<SavedMeal[]> {
    return this.savedMeals;
  }

  async saveMeal(request: CreateSavedMealRequest): Promise<void> {
    if (!this.savedMeals.some((save) => save.mealId === request.mealId)) {
      this.savedMeals.push({ mealId: request.mealId } as SavedMeal);
    }
  }
}

export let storage: IStorage = new MemoryStorage();

export async function createStorage(): Promise<IStorage> {
  if (!db) {
    console.warn("DATABASE_URL not configured. Using in-memory storage for development.");
    storage = new MemoryStorage();
    return storage;
  }

  const dbStorage = new DatabaseStorage();

  try {
    await dbStorage.ping();
    storage = dbStorage;
    return storage;
  } catch (error) {
    console.warn("Database connection failed. Falling back to in-memory storage.", error);
    storage = new MemoryStorage();
    return storage;
  }
}
