import { useMeals, useSaveMeal, type Meal } from "@/hooks/use-meals";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { Button } from "@/components/Button";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Clock, Flame, Heart, RefreshCw, ChefHat, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

function MealCard({ meal, matchScore }: { meal: Meal; matchScore: number }) {
  const { toast } = useToast();
  const { mutate: saveMeal, isPending: isSaving } = useSaveMeal();
  const [, setLocation] = useLocation();

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    saveMeal(meal.id, {
      onSuccess: () => {
        toast({ title: "Meal Saved!", description: "Added to your favorites." });
      }
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg border border-border/50 flex flex-col mb-6 last:mb-24"
    >
      <div className="relative h-48 w-full">
        <img 
          src={meal.imageUrl} 
          alt={meal.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
          {matchScore}% Match
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-foreground leading-tight">{meal.title}</h3>
        </div>
        
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {meal.description}
        </p>

        <div className="flex items-center gap-4 mb-6 text-sm font-medium text-foreground/80">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1.5 text-accent" /> {meal.prepTime}m
          </div>
          <div className="flex items-center">
            <Flame className="w-4 h-4 mr-1.5 text-accent" /> {meal.calories} kcal
          </div>
        </div>

        <div className="mt-auto flex gap-3">
          <Button 
            className="flex-1"
            onClick={() => setLocation(`/recipe/${meal.id}`)}
          >
            View Recipe
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-xl border-2"
            onClick={handleSave}
            disabled={isSaving}
          >
            <Heart className={cn("w-5 h-5", isSaving && "animate-pulse")} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Results() {
  const { dietType } = useOnboardingStore();
  const { data: meals, isLoading } = useMeals({ diet: dietType });
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[var(--background-soft)] max-w-lg mx-auto shadow-2xl overflow-hidden flex flex-col">
      <div className="pt-8 px-6 pb-4 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setLocation("/onboarding/review")} className="p-2 -ml-2 hover:bg-muted rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="bg-primary/10 px-3 py-1 rounded-full text-primary text-xs font-bold uppercase tracking-wider">
            Smart Matches
          </div>
          <div className="w-10" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Top Picks for You</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 no-scrollbar">
        {isLoading ? (
          <div className="space-y-6">
             {[1, 2, 3].map(i => (
               <div key={i} className="h-80 bg-white rounded-3xl animate-pulse" />
             ))}
          </div>
        ) : (
          <>
            {meals?.map((meal, idx) => (
              <MealCard 
                key={meal.id} 
                meal={meal} 
                matchScore={98 - (idx * 5)} 
              />
            ))}
            
            {(!meals || meals.length === 0) && (
              <div className="text-center py-12">
                <ChefHat className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-xl font-bold text-foreground">No matches found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
                <Button 
                  variant="outline" 
                  className="mt-6"
                  onClick={() => setLocation("/onboarding/review")}
                >
                  Adjust Preferences
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <div className="bg-white border-t border-border p-4 sticky bottom-0 z-20">
        <Button 
          variant="outline" 
          className="w-full border-2 border-primary/20 text-primary hover:bg-primary/5 h-14"
          onClick={() => window.location.reload()}
        >
          <RefreshCw className="mr-2 w-5 h-5" /> Regenerate
        </Button>
      </div>
    </div>
  );
}
