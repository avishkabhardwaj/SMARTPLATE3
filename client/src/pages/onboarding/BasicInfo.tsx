import { OnboardingLayout } from "./Layout";
import { useOnboardingStore } from "@/hooks/use-onboarding-store";
import { Button } from "@/components/Button";
import { useLocation } from "wouter";
import { MapPin, User, ArrowRight } from "lucide-react";

export default function BasicInfo() {
  const [, setLocation] = useLocation();
  const { age, gender, location: userLocation, setBasicInfo } = useOnboardingStore();

  const isValid = age && gender && userLocation;

  return (
    <OnboardingLayout 
      step={1} 
      title="Tell us about you" 
      subtitle="We use this to calculate your daily nutritional needs."
      canGoBack={false}
    >
      <div className="space-y-6">
        {/* Age Input */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground/80 ml-1">Age</label>
          <div className="relative">
            <input
              type="number"
              placeholder="e.g. 28"
              value={age}
              onChange={(e) => setBasicInfo({ age: e.target.value })}
              className="w-full h-14 pl-4 pr-4 rounded-xl bg-white border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-lg font-medium"
            />
          </div>
        </div>

        {/* Gender Selection */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground/80 ml-1">Gender</label>
          <div className="grid grid-cols-2 gap-3">
            {["Female", "Male", "Non-binary", "Other"].map((opt) => (
              <button
                key={opt}
                onClick={() => setBasicInfo({ gender: opt })}
                className={`h-14 rounded-xl font-medium border-2 transition-all ${
                  gender === opt
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border bg-white text-muted-foreground hover:border-primary/30"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Location Input */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground/80 ml-1">Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="City or Zip Code"
              value={userLocation}
              onChange={(e) => setBasicInfo({ location: e.target.value })}
              className="w-full h-14 pl-12 pr-4 rounded-xl bg-white border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-lg font-medium"
            />
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full max-w-lg mx-auto p-6 bg-gradient-to-t from-background via-background to-transparent z-10">
        <Button 
          className="w-full shadow-xl" 
          size="lg"
          disabled={!isValid}
          onClick={() => setLocation("/onboarding/taste")}
        >
          Next Step <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </OnboardingLayout>
  );
}
