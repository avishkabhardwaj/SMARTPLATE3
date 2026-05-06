
import { z } from 'zod';
import { meals, insertMealSchema, insertSavedMealSchema } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  meals: {
    list: {
      method: 'GET' as const,
      path: '/api/meals',
      // Optional filtering params could go here
      input: z.object({
        diet: z.string().optional(),
        search: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof meals.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/meals/:id',
      responses: {
        200: z.custom<typeof meals.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  savedMeals: {
    list: {
      method: 'GET' as const,
      path: '/api/saved-meals',
      responses: {
        200: z.array(z.custom<typeof meals.$inferSelect>()), // Return full meal objects for simplicity
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/saved-meals',
      input: z.object({ mealId: z.number() }),
      responses: {
        201: z.object({ success: z.boolean() }),
        400: errorSchemas.validation,
      },
    },
  },
};

// ============================================
// HELPER
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type MealResponse = z.infer<typeof api.meals.get.responses[200]>;
export type MealsListResponse = z.infer<typeof api.meals.list.responses[200]>;
