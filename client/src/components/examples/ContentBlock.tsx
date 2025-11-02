import ContentBlock from "../ContentBlock";
import { Sparkles } from "lucide-react";

export default function ContentBlockExample() {
  return (
    <ContentBlock
      title="Recursos Avançados"
      description="Explore capacidades poderosas com tecnologia de ponta para transformar suas ideias em realidade."
      icon={Sparkles}
      index={0}
      action={{
        label: "Começar Agora",
        onClick: () => console.log("Action triggered"),
      }}
    />
  );
}
