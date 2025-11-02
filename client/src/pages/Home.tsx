import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Brain, Lightbulb, Zap, Sparkles, Target, Rocket, X } from "lucide-react";
import ContentBlock from "@/components/ContentBlock";
import BackgroundOverlay from "@/components/BackgroundOverlay";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  const selectedOption = aiOptions.find((option) => option.id === selectedId);

  const handleCardClick = (id: string, index: number) => {
    setClickedIndex(index);
    setSelectedId(id);
  };

  const handleClose = () => {
    setSelectedId(null);
    setClickedIndex(null);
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
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="min-h-screen flex items-center justify-center p-8"
          >
            <div className="max-w-5xl mx-auto w-full">
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  mass: 0.8
                }}
                className="text-center mb-16"
              >
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Escolha sua Inteligência Artificial
                </h1>
                <p className="text-lg text-muted-foreground">
                  Selecione a opção que melhor atende suas necessidades
                </p>
              </motion.div>

              <div className="flex flex-col md:flex-row gap-8 justify-center items-center perspective-1000">
                {aiOptions.map((option, index) => {
                  const Icon = option.icon;
                  return (
                    <motion.div
                      key={option.id}
                      initial={{ 
                        opacity: 0, 
                        y: 100,
                        rotateX: -15,
                        scale: 0.8
                      }}
                      animate={{ 
                        opacity: 1, 
                        y: 0,
                        rotateX: 0,
                        scale: 1
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                        mass: 1.2,
                        delay: index * 0.15,
                      }}
                      whileHover={{
                        y: -12,
                        rotateY: 5,
                        scale: 1.05,
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 10
                        }
                      }}
                      style={{
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <Card
                        data-testid={`card-ai-${option.title.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => handleCardClick(option.id, index)}
                        className="w-72 h-96 p-8 cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 flex flex-col items-center justify-center text-center shadow-xl"
                      >
                        <motion.div
                          animate={{
                            y: [0, -8, 0],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.3
                          }}
                          className="mb-8"
                        >
                          <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center shadow-lg">
                            <Icon className="w-12 h-12 text-primary" />
                          </div>
                        </motion.div>

                        <h3 className="text-2xl font-semibold text-foreground mb-3">
                          {option.title}
                        </h3>
                        <p className="text-base text-muted-foreground opacity-80">
                          {option.description}
                        </p>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen relative z-50 pt-12 pb-12 px-8"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ 
                  opacity: 0, 
                  y: 200,
                  scale: 0.8,
                  rotateX: 45
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  scale: 1,
                  rotateX: 0
                }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 25,
                  mass: 1.5,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
                className="relative"
              >
                <Button
                  data-testid="button-close"
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="absolute -top-4 -right-4 z-10 shadow-lg"
                >
                  <X className="w-5 h-5" />
                </Button>

                <div className="bg-card border border-card-border rounded-2xl p-8 shadow-2xl">
                  <motion.div 
                    className="flex items-center gap-4 mb-8"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    {selectedOption && (
                      <>
                        <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center shadow-lg">
                          <selectedOption.icon className="w-10 h-10 text-primary" />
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
                  </motion.div>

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
