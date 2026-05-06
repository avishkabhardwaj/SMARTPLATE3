import { OnboardingLayout } from "./Layout";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { SelectableCard } from "@/components/SelectableCard";
import { Button } from "@/components/Button";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Diet() {
  const [, setLocation] = useLocation();
  const { dietType, setDietType } = useOnboardingStore();

  const diets = [
    { 
      id: "Omnivore", 
      desc: "I eat everything.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop"
    },
    { 
      id: "Vegetarian", 
      desc: "No meat, please.",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop"
    },
    { 
      id: "Vegan", 
      desc: "Plant-based only.",
      img: "https://images.unsplash.com/photo-1540914124281-342587941389?w=200&h=200&fit=crop"
    },
    { 
      id: "Keto", 
      desc: "High fat, low carbs.",
      img: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=200&h=200&fit=crop"
    },
    { 
      id: "Paleo", 
      desc: "Like a caveman.",
      img: "https://images.unsplash.com/photo-1532980400857-e8d9d275d858?w=200&h=200&fit=crop"
    },
  ];

  return (
    <OnboardingLayout 
      step={4} 
      title="Diet Type" 
      subtitle="What's your typical eating style?"
    >
      <div className="space-y-4">
        {diets.map((diet) => (
          <SelectableCard
            key={diet.id}
            title={diet.id}
            description={diet.desc}
            image={diet.img}
            selected={dietType === diet.id}
            onClick={() => setDietType(diet.id)}
          />
        ))}
      </div>

      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-6 bg-gradient-to-t from-background via-background to-transparent z-10">
        <Button 
          className="w-full shadow-xl" 
          size="lg"
          onClick={() => setLocation("/onboarding/context")}
        >
          Next Step <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </OnboardingLayout>
  );
}
