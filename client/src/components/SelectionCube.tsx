import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface SelectionCubeProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

export function SelectionCube({ label, selected, onClick, icon }: SelectionCubeProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative flex flex-col items-center justify-center aspect-square rounded-2xl p-4 transition-all duration-300 w-full",
        selected 
          ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20 ring-2 ring-primary ring-offset-2 ring-offset-background" 
          : "bg-white text-muted-foreground shadow-sm hover:shadow-md border border-border/50"
      )}
    >
      {selected && (
        <div className="absolute top-2 right-2 bg-white/20 rounded-full p-1">
          <Check className="w-3 h-3 text-white" />
        </div>
      )}
      
      {icon && <div className={cn("mb-2 text-2xl", selected ? "text-white" : "text-primary/60")}>{icon}</div>}
      
      <span className={cn("font-medium text-sm md:text-base", selected ? "text-white" : "text-foreground")}>
        {label}
      </span>
    </motion.button>
  );
}
