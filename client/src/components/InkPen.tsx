import { motion } from "framer-motion";
import { Paintbrush } from "lucide-react";

interface InkPenProps {
  isActive: boolean;
}

export default function InkPen({ isActive }: InkPenProps) {
  if (!isActive) return null;

  return (
    <>
      {/* Caneta com física aprimorada */}
      <motion.div
        initial={{ opacity: 0, y: -150, scale: 0.6, rotateZ: -10 }}
        animate={{
          opacity: [0, 1, 1, 1, 0],
          y: [-150, 0, window.innerHeight * 0.4, window.innerHeight * 0.92, window.innerHeight + 100],
          scale: [0.6, 1, 1.05, 1, 0.8],
          rotateZ: [-10, 2, 0, -2, 0],
        }}
        transition={{
          duration: 3,
          ease: [0.22, 1, 0.36, 1],
          times: [0, 0.15, 0.45, 0.8, 1]
        }}
        className="fixed left-1/2 -translate-x-1/2 z-[60] pointer-events-none"
        style={{
          filter: "drop-shadow(0 25px 50px rgba(0,0,0,0.45))",
        }}
      >
        <div className="relative" style={{ transformStyle: "preserve-3d" }}>
          {/* Corpo principal */}
          <motion.div
            animate={{
              rotateY: [0, 180, 360],
              rotateX: [8, -8, 8],
              rotateZ: [0, -6, 0, 6, 0],
            }}
            transition={{
              rotateY: { duration: 3, ease: "linear" },
              rotateX: { duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" },
              rotateZ: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-32 h-32 relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Corpo da caneta com brilho realista */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              animate={{
                boxShadow: [
                  "0 0 40px rgba(168, 85, 247, 0.8), inset 0 -10px 25px rgba(0,0,0,0.3)",
                  "0 0 60px rgba(168, 85, 247, 1), inset 0 -15px 30px rgba(0,0,0,0.35)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut"
              }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(168,85,247,1), rgba(192,132,252,0.9), rgba(168,85,247,0.7))",
                transform: "translateZ(30px)",
              }}
            >
              <Paintbrush className="w-16 h-16 text-white/90 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg" />
            </motion.div>

            {/* Reflexo/sombra traseira */}
            <div
              className="absolute inset-0 rounded-2xl blur-xl bg-gradient-to-t from-primary/60 to-transparent"
              style={{
                transform: "translateZ(-10px)",
              }}
            />

            {/* Efeito de tinta */}
            <motion.div
              className="absolute top-full left-1/2 -translate-x-1/2 origin-top"
              animate={{
                height: ["0px", "100px", "220px", "350px", "420px"],
                opacity: [0, 0.9, 0.8, 0.5, 0],
                scaleX: [0.3, 0.5, 0.8, 1, 1.2],
              }}
              transition={{
                duration: 3,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.2, 0.4, 0.7, 1]
              }}
              style={{
                width: "10px",
                background: "linear-gradient(to bottom, rgba(168, 85, 247, 1), rgba(168, 85, 247, 0.6), transparent)",
                filter: "blur(3px)",
                boxShadow: "0 0 40px rgba(168, 85, 247, 0.8)",
              }}
            >
              {/* Gota */}
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full"
                animate={{
                  y: [0, 40, 90],
                  scale: [0.5, 1.4, 0],
                  opacity: [0.9, 0.5, 0],
                }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeOut",
                  times: [0, 0.5, 1],
                }}
                style={{
                  background: "radial-gradient(circle, rgba(168,85,247,0.8), transparent)",
                  filter: "blur(6px)",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Rastro vertical aprimorado */}
      <motion.div
        className="fixed left-1/2 top-0 -translate-x-1/2 z-[55] pointer-events-none origin-top"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ 
          scaleY: 1, 
          opacity: [0, 0.9, 0.7, 0.4],
          width: ["3px", "6px", "10px"]
        }}
        transition={{
          scaleY: { duration: 2.8, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 2.8, times: [0, 0.3, 0.7, 1] },
          width: { duration: 2.2, ease: "easeOut" },
        }}
        style={{
          height: "100vh",
          background: `
            linear-gradient(
              to bottom,
              transparent,
              rgba(168,85,247,0.2) 10%,
              rgba(168,85,247,0.6) 35%,
              rgba(168,85,247,0.8) 60%,
              rgba(168,85,247,0.5) 80%,
              transparent
            )
          `,
          filter: "blur(6px)",
          boxShadow: "0 0 80px rgba(168,85,247,0.6)",
        }}
      />

      {/* Partículas de brilho */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed z-[54] pointer-events-none rounded-full"
          initial={{
            left: "50%",
            top: `${15 + i * 12}%`,
            opacity: 0,
            scale: 0
          }}
          animate={{
            left: `${50 + (i % 2 === 0 ? 1 : -1) * (Math.random() * 10 + 3)}%`,
            top: `${15 + i * 12 + Math.random() * 10}%`,
            opacity: [0, 0.9, 0],
            scale: [0, 1.4, 0]
          }}
          transition={{
            duration: 1.8 + Math.random(),
            delay: 0.2 + i * 0.2,
            ease: "easeOut",
            repeat: Infinity
          }}
          style={{
            width: `${6 + Math.random() * 10}px`,
            height: `${6 + Math.random() * 10}px`,
            background: "radial-gradient(circle, rgba(255,255,255,0.9), rgba(168,85,247,0.3))",
            filter: "blur(3px)",
            boxShadow: "0 0 20px rgba(168,85,247,0.8)"
          }}
        />
      ))}
    </>
  );
}