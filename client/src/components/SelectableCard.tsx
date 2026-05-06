import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

interface SelectableCardProps {
  title: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  image?: string;
}

export function SelectableCard({ title, description, selected, onClick, image }: SelectableCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative flex items-center p-4 rounded-3xl cursor-pointer transition-all duration-300 border-2 overflow-hidden",
        selected
          ? "border-primary bg-primary/5"
          : "border-transparent bg-white shadow-sm hover:shadow-md"
      )}
    >
      {image && (
        <div className="w-16 h-16 rounded-2xl bg-muted mr-4 overflow-hidden shrink-0">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      
      <div className="flex-1">
        <h3 className={cn("font-bold text-lg", selected ? "text-primary" : "text-foreground")}>{title}</h3>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      
      <div className={cn(
        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
        selected ? "bg-primary border-primary" : "border-muted-foreground/30"
      )}>
        {selected && <CheckCircle2 className="w-4 h-4 text-white" />}
      </div>
    </motion.div>
  );
}
