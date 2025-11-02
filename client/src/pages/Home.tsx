import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Lightbulb, Zap, Sparkles, Target, Rocket, X } from "lucide-react";
import AICard from "@/components/AICard";
import ContentBlock from "@/components/ContentBlock";
import BackgroundOverlay from "@/components/BackgroundOverlay";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

interface AIOption {
  id: string;
  title: string;
  description: string;
  icon: typeof Brain;
  content: {
    title: string;
    description: string;
    icon: typeof Sparkles;
  }[];
}

const aiOptions: AIOption[] = [
  {
    id: "creative",
    title: "AI Criativa",
    description: "Gere ideias inovadoras e conteúdo criativo",
    icon: Brain,
    content: [
      {
        title: "Geração de Conteúdo",
        description: "Crie textos, histórias e artigos com qualidade profissional usando inteligência artificial avançada.",
        icon: Sparkles,
      },
      {
        title: "Brainstorming Inteligente",
        description: "Explore novas perspectivas e ideias criativas para seus projetos com sugestões contextualizadas.",
        icon: Lightbulb,
      },
      {
        title: "Análise Criativa",
        description: "Receba feedback detalhado e sugestões de melhoria para elevar a qualidade do seu trabalho criativo.",
        icon: Target,
      },
    ],
  },
  {
    id: "analytical",
    title: "AI Analítica",
    description: "Análise profunda de dados e insights",
    icon: Lightbulb,
    content: [
      {
        title: "Processamento de Dados",
        description: "Transforme grandes volumes de dados em insights acionáveis com análises precisas e rápidas.",
        icon: Zap,
      },
      {
        title: "Visualização Inteligente",
        description: "Crie gráficos e visualizações que revelam padrões ocultos nos seus dados de forma clara.",
        icon: Target,
      },
      {
        title: "Previsões Avançadas",
        description: "Utilize modelos preditivos para antecipar tendências e tomar decisões estratégicas informadas.",
        icon: Rocket,
      },
    ],
  },
  {
    id: "productive",
    title: "AI Produtiva",
    description: "Automatize tarefas e aumente eficiência",
    icon: Zap,
    content: [
      {
        title: "Automação Inteligente",
        description: "Automatize processos repetitivos e economize tempo valioso para focar no que realmente importa.",
        icon: Rocket,
      },
      {
        title: "Assistente Pessoal",
        description: "Organize sua agenda, priorize tarefas e receba lembretes personalizados para máxima produtividade.",
        icon: Brain,
      },
      {
        title: "Otimização de Workflow",
        description: "Identifique gargalos e melhore seus processos de trabalho com recomendações inteligentes.",
        icon: Sparkles,
      },
    ],
  },
];

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedOption = aiOptions.find((option) => option.id === selectedId);

  const handleCardClick = (id: string) => {
    setSelectedId(id);
  };

  const handleClose = () => {
    setSelectedId(null);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ThemeToggle />
      
      <BackgroundOverlay isVisible={!!selectedId} />

      <AnimatePresence mode="wait">
        {!selectedId ? (
          <motion.div
            key="cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-8"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Escolha sua Inteligência Artificial
                </h1>
                <p className="text-lg text-muted-foreground">
                  Selecione a opção que melhor atende suas necessidades
                </p>
              </motion.div>

              <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                {aiOptions.map((option, index) => (
                  <AICard
                    key={option.id}
                    id={option.id}
                    title={option.title}
                    description={option.description}
                    icon={option.icon}
                    delay={index * 0.2}
                    isSelected={false}
                    onClick={() => handleCardClick(option.id)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen relative z-50 pt-20 pb-12 px-8"
          >
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className="relative"
              >
                <Button
                  data-testid="button-close"
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="absolute -top-2 -right-2 z-10"
                >
                  <X className="w-5 h-5" />
                </Button>

                <div className="bg-card border border-card-border rounded-2xl p-8 shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    {selectedOption && (
                      <>
                        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                          <selectedOption.icon className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-foreground">
                            {selectedOption.title}
                          </h2>
                          <p className="text-base text-muted-foreground">
                            {selectedOption.description}
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="space-y-6">
                    {selectedOption?.content.map((block, index) => (
                      <ContentBlock
                        key={index}
                        title={block.title}
                        description={block.description}
                        icon={block.icon}
                        index={index}
                        action={{
                          label: "Explorar",
                          onClick: () => console.log(`Explorando ${block.title}`),
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
