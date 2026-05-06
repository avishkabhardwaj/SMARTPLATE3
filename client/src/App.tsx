import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import BasicInfo from "@/pages/onboarding/BasicInfo";
import Taste from "@/pages/onboarding/Taste";
import Allergies from "@/pages/onboarding/Allergies";
import Diet from "@/pages/onboarding/Diet";
import Context from "@/pages/onboarding/Context";
import Review from "@/pages/onboarding/Review";
import Loading from "@/pages/Loading";
import Results from "@/pages/Results";
import RecipeDetail from "@/pages/RecipeDetail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Onboarding Flow */}
      <Route path="/onboarding/basic-info" component={BasicInfo} />
      <Route path="/onboarding/taste" component={Taste} />
      <Route path="/onboarding/allergies" component={Allergies} />
      <Route path="/onboarding/diet" component={Diet} />
      <Route path="/onboarding/context" component={Context} />
      <Route path="/onboarding/review" component={Review} />
      
      {/* Core App */}
      <Route path="/loading" component={Loading} />
      <Route path="/results" component={Results} />
      <Route path="/recipe/:id" component={RecipeDetail} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
