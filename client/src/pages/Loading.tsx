import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ChefHat } from "lucide-react";

export default function Loading() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("/results");
    }, 3000);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background-soft)] p-8 text-center">
      <div className="relative mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-dashed border-primary/30 rounded-full w-32 h-32"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-32 h-32 flex items-center justify-center bg-white rounded-full shadow-xl z-10 relative"
        >
          <ChefHat className="w-12 h-12 text-primary" />
        </motion.div>
      </div>
      
      <h2 className="text-2xl font-bold text-foreground mb-2">Finding your perfect meal...</h2>
      <p className="text-muted-foreground">Matching nutrition, taste & context</p>
    </div>
  );
}
