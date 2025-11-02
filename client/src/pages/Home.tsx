import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Leaf, Flame, UtensilsCrossed, Sparkles, ChefHat, Heart, X } from "lucide-react";
import ContentBlock from "@/components/ContentBlock";
import BackgroundOverlay from "@/components/BackgroundOverlay";
import ThemeToggle from "@/components/ThemeToggle";
import InkPen from "@/components/InkPen";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PotatoOption {
  id: string;
  title: string;
  description: string;
  icon: typeof Leaf;
  content: {
    title: string;
    description: string;
    icon: typeof Sparkles;
  }[];
}

const potatoOptions: PotatoOption[] = [
  {
    id: "frita",
    title: "Batata Frita",
    description: "Crocante por fora, macia por dentro",
    icon: Flame,
    content: [
      {
        title: "Fritura Perfeita",
        description: "Descubra o segredo para fazer batatas fritas douradas e crocantes que derretem na boca.",
        icon: Flame,
      },
      {
        title: "Temperos Especiais",
        description: "Explore combinações únicas de temperos e ervas para elevar suas batatas fritas a outro nível.",
        icon: Sparkles,
      },
      {
        title: "Molhos Incríveis",
        description: "Aprenda a preparar molhos artesanais que combinam perfeitamente com batatas fritas crocantes.",
        icon: ChefHat,
      },
    ],
  },
  {
    id: "assada",
    title: "Batata Assada",
    description: "Sabor natural e saudável",
    icon: UtensilsCrossed,
    content: [
      {
        title: "Assado ao Forno",
        description: "Técnicas profissionais para assar batatas com casca crocante e interior cremoso e suculento.",
        icon: Flame,
      },
      {
        title: "Recheios Gourmet",
        description: "Crie batatas recheadas com ingredientes nobres como queijos, cogumelos e ervas frescas.",
        icon: Heart,
      },
      {
        title: "Acompanhamentos",
        description: "Descubra quais pratos harmonizam melhor com batatas assadas para refeições memoráveis.",
        icon: UtensilsCrossed,
      },
    ],
  },
  {
    id: "pure",
    title: "Purê de Batata",
    description: "Cremoso e reconfortante",
    icon: Heart,
    content: [
      {
        title: "Textura Perfeita",
        description: "Aprenda a fazer purê de batata extremamente cremoso e aveludado sem grumos.",
        icon: Sparkles,
      },
      {
        title: "Variações Gourmet",
        description: "Explore versões sofisticadas com alho assado, trufas, queijos especiais e ervas aromáticas.",
        icon: ChefHat,
      },
      {
        title: "Apresentação",
        description: "Técnicas de emplatamento profissional para servir purê de batata de forma elegante.",
        icon: Heart,
      },
    ],
  },
];

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);
  const [showInkPen, setShowInkPen] = useState(false);

  const selectedOption = potatoOptions.find((option) => option.id === selectedId);

  const handleCardClick = (id: string, index: number) => {
    setClickedIndex(index);
    setShowInkPen(true);
    setTimeout(() => {
      setSelectedId(id);
    }, 300);
    setTimeout(() => {
      setShowInkPen(false);
    }, 2500);
  };

  const handleClose = () => {
    setSelectedId(null);
    setClickedIndex(null);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ThemeToggle />
      
      <InkPen isActive={showInkPen} />
      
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
                  Escolha seu Tipo de Batata
                </h1>
                <p className="text-lg text-muted-foreground">
                  Descubra receitas e segredos para cada preparo
                </p>
              </motion.div>

              <div className="flex flex-col md:flex-row gap-8 justify-center items-center perspective-1000">
                {potatoOptions.map((option, index) => {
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
                        data-testid={`card-batata-${option.title.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => handleCardClick(option.id, index)}
                        className="w-72 h-96 p-8 cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 flex flex-col items-center justify-center text-center shadow-xl relative overflow-hidden"
                      >
                        <motion.div
                          className="absolute inset-0 pointer-events-none"
                          initial={{ 
                            clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)"
                          }}
                          animate={{ 
                            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
                          }}
                          transition={{
                            duration: 1.2,
                            delay: index * 0.15 + 0.3,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
                        </motion.div>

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
                          className="mb-8 relative z-10"
                        >
                          <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center shadow-lg">
                            <Icon className="w-12 h-12 text-primary" />
                          </div>
                        </motion.div>

                        <h3 className="text-2xl font-semibold text-foreground mb-3 relative z-10">
                          {option.title}
                        </h3>
                        <p className="text-base text-muted-foreground opacity-80 relative z-10">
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

                <div className="bg-card border-2 border-primary/30 rounded-2xl p-8 shadow-2xl overflow-hidden relative"
                  style={{
                    background: "radial-gradient(circle at top left, hsl(var(--card)), hsl(var(--card)) 70%)",
                  }}
                >
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{
                      duration: 3,
                      times: [0, 0.5, 1],
                    }}
                    style={{
                      background: "radial-gradient(circle at 30% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 70%)",
                    }}
                  />

                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" style={{ zIndex: 1 }}>
                    <defs>
                      <filter id="goo">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo" />
                      </filter>
                    </defs>
                    {[...Array(8)].map((_, i) => (
                      <motion.circle
                        key={i}
                        r="50"
                        fill="rgba(168, 85, 247, 0.3)"
                        filter="url(#goo)"
                        initial={{ cx: -50, cy: 100 + i * 80 }}
                        animate={{ 
                          cx: ["-50", "110%"],
                          cy: [100 + i * 80, 150 + i * 80, 100 + i * 80]
                        }}
                        transition={{
                          duration: 2.5,
                          delay: 0.5 + i * 0.15,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </svg>

                  <motion.div
                    initial={{ 
                      clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)"
                    }}
                    animate={{ 
                      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
                    }}
                    transition={{
                      duration: 2.5,
                      delay: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ position: "relative", zIndex: 2 }}
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1, duration: 0.5 }}
                    >
                      <motion.div 
                        className="flex items-center gap-4 mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                      >
                        {selectedOption && (
                          <>
                            <motion.div 
                              className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center shadow-lg"
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ 
                                delay: 1.3,
                                type: "spring",
                                stiffness: 200,
                                damping: 15
                              }}
                            >
                              <selectedOption.icon className="w-10 h-10 text-primary" />
                            </motion.div>
                            <div>
                              <motion.h2 
                                className="text-3xl font-bold text-foreground"
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 1.4, duration: 0.5 }}
                              >
                                {selectedOption.title}
                              </motion.h2>
                              <motion.p 
                                className="text-base text-muted-foreground"
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 1.5, duration: 0.5 }}
                              >
                                {selectedOption.description}
                              </motion.p>
                            </div>
                          </>
                        )}
                      </motion.div>

                      <div className="space-y-6">
                        {selectedOption?.content.map((block, index) => (
                          <motion.div
                            key={index}
                            initial={{ 
                              clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
                              opacity: 0
                            }}
                            animate={{ 
                              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                              opacity: 1
                            }}
                            transition={{
                              delay: 1.6 + index * 0.2,
                              duration: 0.8,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            <ContentBlock
                              title={block.title}
                              description={block.description}
                              icon={block.icon}
                              index={index}
                              action={{
                                label: "Ver Receita",
                                onClick: () => console.log(`Vendo receita: ${block.title}`),
                              }}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.6, 0] }}
                    transition={{
                      duration: 2,
                      times: [0, 0.5, 1],
                      delay: 0.3
                    }}
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.3), transparent)",
                      backgroundSize: "200% 100%",
                    }}
                  >
                    <motion.div
                      animate={{
                        backgroundPosition: ["0% 0%", "200% 0%"],
                      }}
                      transition={{
                        duration: 2,
                        ease: "easeInOut",
                      }}
                      className="w-full h-full"
                      style={{
                        background: "inherit",
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
