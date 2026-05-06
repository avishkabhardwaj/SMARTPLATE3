import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Types derived from schema via api
export type Meal = z.infer<typeof api.meals.get.responses[200]>;

// GET /api/meals
export function useMeals(filters?: { diet?: string; search?: string }) {
  const queryString = filters 
    ? `?${new URLSearchParams(filters as Record<string, string>).toString()}` 
    : "";
    
  return useQuery({
    queryKey: [api.meals.list.path, filters],
    queryFn: async () => {
      const res = await fetch(api.meals.list.path + queryString);
      if (!res.ok) throw new Error("Failed to fetch meals");
      // For demo purposes, if API returns empty/error we might want fallbacks, 
      // but strictly we just return the parsed response
      return api.meals.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/meals/:id
export function useMeal(id: number) {
  return useQuery({
    queryKey: [api.meals.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.meals.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch meal");
      return api.meals.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// POST /api/saved-meals (Save a meal)
export function useSaveMeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (mealId: number) => {
      const res = await fetch(api.savedMeals.create.path, {
        method: api.savedMeals.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mealId }),
      });
      
      if (!res.ok) {
        throw new Error("Failed to save meal");
      }
      return api.savedMeals.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.savedMeals.list.path] });
    },
  });
}

// GET /api/saved-meals
export function useSavedMeals() {
  return useQuery({
    queryKey: [api.savedMeals.list.path],
    queryFn: async () => {
      const res = await fetch(api.savedMeals.list.path);
      if (!res.ok) throw new Error("Failed to fetch saved meals");
      return api.savedMeals.list.responses[200].parse(await res.json());
    },
  });
}
