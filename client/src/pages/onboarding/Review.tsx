import { OnboardingLayout } from "./Layout";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { Button } from "@/components/Button";
import { useLocation } from "wouter";
import { Check, Edit2 } from "lucide-react";

export default function Review() {
  const [, setLocation] = useLocation();
  const state = useOnboardingStore();

  const sections = [
    { title: "Profile", value: `${state.age} • ${state.gender} • ${state.location}`, link: "/onboarding/basic-info" },
    { title: "Taste", value: state.tastePreferences.join(", ") || "No specific preferences", link: "/onboarding/taste" },
    { title: "Allergies", value: state.allergies.join(", ") || "None", link: "/onboarding/allergies" },
    { title: "Diet", value: state.dietType, link: "/onboarding/diet" },
    { title: "Context", value: `${state.timeAvailable} • ${state.hungerLevel}/5 Hunger • ${state.peopleCount} People`, link: "/onboarding/context" },
  ];

  return (
    <OnboardingLayout 
      step={5} 
      totalSteps={5}
      title="Ready to eat?" 
      subtitle="We've found some great matches."
    >
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-border space-y-6">
        {sections.map((section, idx) => (
          <div key={idx} className="flex items-start justify-between group">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{section.title}</h3>
              <p className="text-foreground font-medium text-lg leading-snug">{section.value}</p>
            </div>
            <button 
              onClick={() => setLocation(section.link)}
              className="p-2 text-primary opacity-50 group-hover:opacity-100 transition-opacity"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-6 bg-gradient-to-t from-background via-background to-transparent z-10">
        <Button 
          className="w-full shadow-xl bg-gradient-to-r from-primary to-primary/90" 
          size="lg"
          onClick={() => setLocation("/loading")}
        >
          Generate My Meal <Check className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </OnboardingLayout>
  );
}
