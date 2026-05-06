
import type { Express } from "express";
import type { Server } from "http";
import { createStorage, storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertMealSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await createStorage();

  // === MEALS ===
  
  app.get(api.meals.list.path, async (req, res) => {
    const meals = await storage.getMeals();
    res.json(meals);
  });

  app.get(api.meals.get.path, async (req, res) => {
    const meal = await storage.getMeal(Number(req.params.id));
    if (!meal) {
      return res.status(404).json({ message: 'Meal not found' });
    }
    res.json(meal);
  });

  // === SAVED MEALS ===

  app.get(api.savedMeals.list.path, async (req, res) => {
    const saved = await storage.getSavedMeals();
    const allMeals = await storage.getMeals();
    const savedMealIds = new Set(saved.map(s => s.mealId));
    const savedMealsList = allMeals.filter(m => savedMealIds.has(m.id));
    
    res.json(savedMealsList);
  });

  app.post(api.savedMeals.create.path, async (req, res) => {
    try {
      const input = api.savedMeals.create.input.parse(req.body);
      await storage.saveMeal(input);
      res.status(201).json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // === SEED DATA ===
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingMeals = await storage.getMeals();
  if (existingMeals.length === 0) {
    const mockMeals = [
      {
        title: "Mediterranean Quinoa Bowl",
        slug: "mediterranean-quinoa-bowl",
        imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        description: "A nutrient-packed bowl featuring fluffy quinoa, crisp cucumber, cherry tomatoes, Kalamata olives, and feta cheese, drizzled with a zesty lemon-herb vinaigrette.",
        calories: 450,
        protein: 15,
        carbs: 55,
        fat: 18,
        prepTime: 20,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          "1 cup quinoa, cooked",
          "1/2 cucumber, diced",
          "1 cup cherry tomatoes, halved",
          "1/4 cup red onion, finely chopped",
          "1/3 cup Kalamata olives, pitted",
          "1/2 cup feta cheese, crumbled",
          "2 tbsp olive oil",
          "1 tbsp lemon juice",
          "1 tsp dried oregano"
        ],
        steps: [
          "In a large bowl, combine the cooked quinoa, cucumber, cherry tomatoes, red onion, and olives.",
          "In a small jar, whisk together olive oil, lemon juice, oregano, salt, and pepper.",
          "Pour the dressing over the salad and toss gently to combine.",
          "Top with crumbled feta cheese before serving."
        ],
        flavorTip: "Toast the quinoa before cooking for an extra nutty flavor.",
        nutritionDisclaimer: "Values are approximate based on standard ingredients.",
        tags: ["Vegetarian", "Gluten-Free", "Healthy"]
      },
      {
        title: "Spicy Basil Chicken Stir-Fry",
        slug: "spicy-basil-chicken",
        imageUrl: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=800&q=80",
        description: "A quick and fiery Thai-inspired stir-fry with ground chicken, fresh basil, garlic, and chilies served over jasmine rice.",
        calories: 520,
        protein: 28,
        carbs: 45,
        fat: 22,
        prepTime: 15,
        difficulty: "Medium",
        servings: 2,
        ingredients: [
          "1 lb ground chicken",
          "4 cloves garlic, minced",
          "2 bird's eye chilies, sliced",
          "1 cup holy basil leaves (or thai basil)",
          "2 tbsp oyster sauce",
          "1 tbsp soy sauce",
          "1 tsp sugar",
          "1 tbsp vegetable oil",
          "Fried egg (optional)"
        ],
        steps: [
          "Heat oil in a wok over high heat. Add garlic and chilies, stir-fry until fragrant.",
          "Add ground chicken and stir-fry until fully cooked, breaking up lumps.",
          "Stir in oyster sauce, soy sauce, and sugar.",
          "Toss in basil leaves and remove from heat immediately as they wilt.",
          "Serve hot over rice, optionally topped with a crispy fried egg."
        ],
        flavorTip: "If you can't find holy basil, regular Italian basil works in a pinch but has a sweeter profile.",
        nutritionDisclaimer: "Sodium content may be high due to sauces.",
        tags: ["Spicy", "High Protein", "Dairy-Free"]
      },
      {
        title: "Creamy Mushroom Risotto",
        slug: "creamy-mushroom-risotto",
        imageUrl: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80",
        description: "Rich and comforting Italian rice dish cooked slowly with white wine, parmesan, and earthy sautéed mushrooms.",
        calories: 600,
        protein: 12,
        carbs: 70,
        fat: 28,
        prepTime: 45,
        difficulty: "Hard",
        servings: 4,
        ingredients: [
          "1.5 cups Arborio rice",
          "1 lb mixed mushrooms, sliced",
          "1/2 cup dry white wine",
          "5 cups chicken or vegetable broth, warm",
          "1 small onion, diced",
          "2 tbsp butter",
          "1/2 cup parmesan cheese, grated",
          "Fresh thyme"
        ],
        steps: [
          "Sauté mushrooms in a separate pan until browned. Set aside.",
          "In a large pot, sauté onion in butter until soft. Add rice and toast for 2 minutes.",
          "Deglaze with white wine and stir until absorbed.",
          "Add warm broth one ladle at a time, stirring constantly until liquid is absorbed before adding more.",
          "Cook until rice is creamy and al dente (about 20 mins).",
          "Stir in parmesan and cooked mushrooms. Season with salt, pepper, and thyme."
        ],
        flavorTip: "Use a mix of wild mushrooms like shiitake and oyster for deeper flavor.",
        nutritionDisclaimer: "High in saturated fat due to butter and cheese.",
        tags: ["Comfort Food", "Vegetarian Option", "Italian"]
      }
    ];

    for (const meal of mockMeals) {
      await storage.createMeal(meal);
    }
    console.log("Database seeded with mock meals");
  }
}
