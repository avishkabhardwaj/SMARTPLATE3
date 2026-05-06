import { useMeal } from "@/hooks/use-meals";
import { Button } from "@/components/Button";
import { Link, useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Flame, ChefHat, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function RecipeDetail() {
  const [match, params] = useRoute("/recipe/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: meal, isLoading } = useMeal(id);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [isCooked, setIsCooked] = useState(false);

  const toggleIngredient = (ing: string) => {
    if (checkedIngredients.includes(ing)) {
      setCheckedIngredients(prev => prev.filter(i => i !== ing));
    } else {
      setCheckedIngredients(prev => [...prev, ing]);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-white" />;
  if (!meal) return <div className="min-h-screen flex items-center justify-center">Meal not found</div>;

  return (
    <div className="min-h-screen bg-white max-w-lg mx-auto shadow-2xl relative">
      {/* Hero Image */}
      <div className="relative h-80 w-full">
        <img 
          src={meal.imageUrl} 
          alt={meal.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <Link href="/results" className="absolute top-8 left-6 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/30 transition-colors">
          <ArrowLeft className="w-6 h-6 text-white" />
        </Link>

        <div className="absolute bottom-0 left-0 w-full p-6 text-white">
          <div className="flex gap-2 mb-3">
             {meal.tags?.slice(0, 3).map(tag => (
               <span key={tag} className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-xs font-bold uppercase tracking-wider">
                 {tag}
               </span>
             ))}
          </div>
          <h1 className="text-3xl font-bold leading-tight mb-2">{meal.title}</h1>
          <div className="flex items-center gap-6 text-sm font-medium opacity-90">
             <div className="flex items-center"><Clock className="w-4 h-4 mr-1.5" /> {meal.prepTime}m</div>
             <div className="flex items-center"><Flame className="w-4 h-4 mr-1.5" /> {meal.calories} kcal</div>
             <div className="flex items-center"><ChefHat className="w-4 h-4 mr-1.5" /> {meal.difficulty}</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pb-32 space-y-8 rounded-t-3xl -mt-6 bg-white relative z-10">
        
        {/* Flavor Tip */}
        {meal.flavorTip && (
          <div className="bg-accent/10 border border-accent/20 p-4 rounded-2xl flex gap-3 items-start">
            <div className="bg-accent text-white p-1.5 rounded-full shrink-0 mt-0.5">
              <ChefHat className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-accent-foreground text-sm mb-1">Chef's Tip</h4>
              <p className="text-sm text-foreground/80">{meal.flavorTip}</p>
            </div>
          </div>
        )}

        {/* Ingredients */}
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            Ingredients <span className="text-muted-foreground text-sm font-normal ml-3">{meal.servings} Servings</span>
          </h3>
          <div className="space-y-3">
            {meal.ingredients.map((ing, i) => {
              const isChecked = checkedIngredients.includes(ing);
              return (
                <div 
                  key={i} 
                  onClick={() => toggleIngredient(ing)}
                  className={cn(
                    "flex items-center p-3 rounded-xl border-2 transition-all cursor-pointer",
                    isChecked ? "bg-muted/30 border-transparent opacity-60" : "bg-white border-border hover:border-primary/50"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-colors",
                    isChecked ? "bg-primary border-primary" : "border-muted-foreground/30"
                  )}>
                    {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <span className={cn("font-medium", isChecked && "line-through")}>{ing}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Instructions */}
        <div>
          <h3 className="text-xl font-bold mb-4">Instructions</h3>
          <div className="space-y-6">
            {meal.steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  {i < meal.steps.length - 1 && <div className="w-0.5 h-full bg-border mt-1" />}
                </div>
                <p className="text-foreground/90 leading-relaxed pt-1 pb-4">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Nutrition Disclaimer */}
        <div className="flex gap-3 text-xs text-muted-foreground bg-muted/30 p-4 rounded-xl">
           <AlertCircle className="w-4 h-4 shrink-0" />
           <p>{meal.nutritionDisclaimer || "Nutritional values are estimates and may vary based on ingredients and portion sizes."}</p>
        </div>

      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-4 bg-white border-t border-border z-20">
        <Button 
          className={cn("w-full shadow-lg transition-all", isCooked ? "bg-green-600 hover:bg-green-700" : "")}
          size="lg"
          onClick={() => setIsCooked(!isCooked)}
        >
          {isCooked ? (
             <><CheckCircle2 className="mr-2 w-5 h-5" /> Cooked!</>
          ) : (
             "Mark as Cooked"
          )}
        </Button>
      </div>
    </div>
  );
}
