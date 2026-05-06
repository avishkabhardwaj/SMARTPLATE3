import { OnboardingLayout } from "./Layout";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { Button } from "@/components/Button";
import { useLocation } from "wouter";
import { ArrowRight, Clock, Users, Flame } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export default function Context() {
  const [, setLocation] = useLocation();
  const { 
    timeAvailable, hungerLevel, peopleCount, ingredients,
    setContext 
  } = useOnboardingStore();

  return (
    <OnboardingLayout 
      step={5} 
      title="Right Now" 
      subtitle="Context is key. What are we working with?"
    >
      <div className="space-y-8">
        
        {/* Time Available */}
        <div className="space-y-3">
          <div className="flex items-center text-sm font-semibold text-foreground/80">
            <Clock className="w-4 h-4 mr-2" /> Time to cook
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["15m", "30m", "45m+"].map((t) => (
              <button
                key={t}
                onClick={() => setContext({ timeAvailable: t })}
                className={`py-3 rounded-xl font-medium border-2 transition-all ${
                  timeAvailable === t
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border bg-white text-muted-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Hunger Level */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm font-semibold text-foreground/80">
            <div className="flex items-center"><Flame className="w-4 h-4 mr-2" /> Hunger Level</div>
            <span className="text-primary">{hungerLevel}/5</span>
          </div>
          <Slider
            defaultValue={[hungerLevel]}
            max={5}
            min={1}
            step={1}
            onValueChange={(vals) => setContext({ hungerLevel: vals[0] })}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground font-medium">
            <span>Snack</span>
            <span>Feast</span>
          </div>
        </div>

        {/* People Count */}
        <div className="space-y-3">
          <div className="flex items-center text-sm font-semibold text-foreground/80">
            <Users className="w-4 h-4 mr-2" /> Eating with
          </div>
          <div className="flex items-center justify-between bg-white border-2 border-border rounded-xl p-2">
            <button 
              onClick={() => setContext({ peopleCount: Math.max(1, peopleCount - 1) })}
              className="w-10 h-10 rounded-lg bg-muted/50 hover:bg-muted flex items-center justify-center text-xl font-bold text-foreground"
            >
              -
            </button>
            <span className="text-xl font-bold">{peopleCount}</span>
            <button 
              onClick={() => setContext({ peopleCount: peopleCount + 1 })}
              className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center text-xl font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* Ingredients */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground/80">Ingredients on hand (Optional)</label>
          <textarea
            placeholder="e.g. Chicken, Broccoli, Rice..."
            value={ingredients}
            onChange={(e) => setContext({ ingredients: e.target.value })}
            className="w-full p-4 rounded-xl bg-white border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all min-h-[100px] resize-none"
          />
        </div>

      </div>

      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-6 bg-gradient-to-t from-background via-background to-transparent z-10">
        <Button 
          className="w-full shadow-xl" 
          size="lg"
          onClick={() => setLocation("/onboarding/review")}
        >
          Review Summary <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </OnboardingLayout>
  );
}
