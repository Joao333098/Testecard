import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContentBlockProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function ContentBlock({
  title,
  description,
  icon: Icon,
  index,
  action,
}: ContentBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.9 + index * 0.15,
        ease: "easeOut",
      }}
      data-testid={`content-block-${index}`}
      className="flex gap-4 items-start p-6 rounded-md bg-card border border-card-border"
    >
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div className="flex-1">
        <h4 className="text-xl font-semibold text-foreground mb-2">{title}</h4>
        <p className="text-base leading-relaxed text-muted-foreground mb-4">
          {description}
        </p>
        {action && (
          <Button
            data-testid={`button-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={action.onClick}
            variant="default"
            size="sm"
          >
            {action.label}
          </Button>
        )}
      </div>
    </motion.div>
  );
}
