import AICard from "../AICard";
import { Brain } from "lucide-react";

export default function AICardExample() {
  return (
    <AICard
      id="1"
      title="AI Criativa"
      description="Gere ideias inovadoras e conteúdo criativo"
      icon={Brain}
      delay={0}
      isSelected={false}
      onClick={() => console.log("AI Card clicked")}
    />
  );
}
