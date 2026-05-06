import { OnboardingLayout } from "./Layout";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { SelectionCube } from "@/components/SelectionCube";
import { Button } from "@/components/Button";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Taste() {
  const [, setLocation] = useLocation();
  const { tastePreferences, toggleTaste } = useOnboardingStore();

  const tastes = [
    { id: "Savory", icon: "🥩" },
    { id: "Sweet", icon: "🍯" },
    { id: "Spicy", icon: "🌶️" },
    { id: "Sour", icon: "🍋" },
    { id: "Bitter", icon: "☕" },
    { id: "Umami", icon: "🍄" },
  ];

  return (
    <OnboardingLayout 
      step={2} 
      title="Flavor Profile" 
      subtitle="Select the flavors that make you happy."
    >
      <div className="grid grid-cols-2 gap-4">
        {tastes.map((taste) => (
          <SelectionCube
            key={taste.id}
            label={taste.id}
            icon={taste.icon}
            selected={tastePreferences.includes(taste.id)}
            onClick={() => toggleTaste(taste.id)}
          />
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-6 bg-gradient-to-t from-background via-background to-transparent z-10">
        <Button 
          className="w-full shadow-xl" 
          size="lg"
          onClick={() => setLocation("/onboarding/allergies")}
        >
          Next Step <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </OnboardingLayout>
  );
}
