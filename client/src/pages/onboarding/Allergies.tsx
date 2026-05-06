import { OnboardingLayout } from "./Layout";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { ToggleChip } from "@/components/ToggleChip";
import { Button } from "@/components/Button";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Allergies() {
  const [, setLocation] = useLocation();
  const { allergies, toggleAllergy } = useOnboardingStore();

  const allergyOptions = [
    "Nuts", "Dairy", "Gluten", "Shellfish", 
    "Soy", "Eggs", "Fish", "Wheat", "None"
  ];

  return (
    <OnboardingLayout 
      step={3} 
      title="Any Allergies?" 
      subtitle="We'll filter out anything that's not safe."
    >
      <div className="flex flex-wrap gap-3">
        {allergyOptions.map((option) => (
          <ToggleChip
            key={option}
            label={option}
            selected={allergies.includes(option)}
            onClick={() => toggleAllergy(option)}
          />
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-6 bg-gradient-to-t from-background via-background to-transparent z-10">
        <Button 
          className="w-full shadow-xl" 
          size="lg"
          onClick={() => setLocation("/onboarding/diet")}
        >
          Next Step <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </OnboardingLayout>
  );
}
