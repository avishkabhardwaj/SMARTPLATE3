import { useLocation, Link } from "wouter";
import { ProgressBar } from "@/components/ProgressBar";
import { ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LayoutProps {
  children: React.ReactNode;
  step: number;
  totalSteps?: number;
  title: string;
  subtitle?: string;
  canGoBack?: boolean;
}

export function OnboardingLayout({ 
  children, 
  step, 
  totalSteps = 5, 
  title, 
  subtitle,
  canGoBack = true 
}: LayoutProps) {
  const [location, setLocation] = useLocation();

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-lg mx-auto shadow-2xl shadow-black/5 overflow-hidden">
      {/* Header */}
      <div className="pt-8 px-6 pb-4 bg-background z-20">
        <div className="flex items-center justify-between mb-6">
          {canGoBack ? (
            <button 
              onClick={handleBack} 
              className="p-2 -ml-2 rounded-full hover:bg-muted/50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
          ) : <div className="w-10" />}
          
          <div className="w-32">
            <ProgressBar currentStep={step} totalSteps={totalSteps} />
          </div>
          
          <div className="w-10 text-right text-xs font-semibold text-muted-foreground">
            {step}/{totalSteps}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
          {subtitle && <p className="text-muted-foreground text-lg leading-snug">{subtitle}</p>}
        </motion.div>
      </div>

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto px-6 pb-32 no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full py-4"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
