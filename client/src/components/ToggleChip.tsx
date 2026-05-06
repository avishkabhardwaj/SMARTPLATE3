import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ToggleChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export function ToggleChip({ label, selected, onClick }: ToggleChipProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-200",
        selected
          ? "bg-accent text-white shadow-lg shadow-accent/25"
          : "bg-white text-muted-foreground border border-border hover:border-accent/50 hover:bg-accent/5"
      )}
    >
      {label}
    </motion.button>
  );
}
