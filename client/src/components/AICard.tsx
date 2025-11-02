import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface AICardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  delay: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function AICard({
  title,
  description,
  icon: Icon,
  delay,
  isSelected,
  onClick,
}: AICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      whileHover={!isSelected ? { y: -8, scale: 1.02 } : {}}
      className="relative"
    >
      <Card
        data-testid={`card-ai-${title.toLowerCase().replace(/\s+/g, '-')}`}
        onClick={onClick}
        className={`w-64 h-80 p-6 cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 flex flex-col items-center justify-center text-center overflow-visible ${
          isSelected ? "shadow-2xl" : "shadow-lg"
        }`}
      >
        <motion.div
          animate={{
            scale: isSelected ? 1.1 : 1,
          }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-10 h-10 text-primary" />
          </div>
        </motion.div>

        <h3 className="text-2xl font-semibold text-foreground mb-3">
          {title}
        </h3>
        <p className="text-base text-muted-foreground opacity-80">
          {description}
        </p>
      </Card>
    </motion.div>
  );
}
