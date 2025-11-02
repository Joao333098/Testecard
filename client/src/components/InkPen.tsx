
import { motion } from "framer-motion";
import { Paintbrush } from "lucide-react";

interface InkPenProps {
  isActive: boolean;
}

export default function InkPen({ isActive }: InkPenProps) {
  if (!isActive) return null;

  return (
    <>
      {/* Caneta com física melhorada */}
      <motion.div
        initial={{ opacity: 0, y: -100, scale: 0.5 }}
        animate={{
          opacity: [0, 1, 1, 1, 0],
          y: [-100, 0, window.innerHeight * 0.4, window.innerHeight * 0.9, window.innerHeight + 100],
          scale: [0.5, 1, 1.05, 1, 0.8],
        }}
        transition={{
          duration: 2.5,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.15, 0.5, 0.85, 1]
        }}
        className="fixed left-1/2 -translate-x-1/2 z-[60] pointer-events-none"
        style={{
          filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
        }}
      >
        <div className="relative" style={{ transformStyle: "preserve-3d" }}>
          <motion.div
            animate={{
              rotateY: [0, 180, 360],
              rotateX: [5, -5, 5],
              rotateZ: [0, -10, 0, 10, 0],
            }}
            transition={{
              rotateY: { duration: 2.5, ease: "linear" },
              rotateX: { duration: 1.2, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" },
              rotateZ: { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-32 h-32 relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Corpo da caneta com gradiente 3D */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/70 rounded-2xl"
              style={{
                transform: "translateZ(25px)",
                boxShadow: `
                  0 0 50px rgba(168, 85, 247, 1),
                  inset 0 -15px 30px rgba(0,0,0,0.3),
                  inset 0 5px 15px rgba(255,255,255,0.2)
                `,
              }}
            >
              <Paintbrush className="w-16 h-16 text-primary-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            
            {/* Sombra da caneta */}
            <div
              className="absolute inset-0 bg-primary/50 rounded-2xl blur-2xl"
              style={{
                transform: "translateZ(-10px)",
              }}
            />

            {/* Efeito de tinta saindo da caneta */}
            <motion.div
              className="absolute top-full left-1/2 -translate-x-1/2 origin-top"
              animate={{
                height: ["0px", "80px", "180px", "300px", "400px"],
                opacity: [0, 0.9, 0.8, 0.6, 0],
                scaleX: [0.3, 0.5, 0.7, 0.9, 1.2]
              }}
              transition={{
                duration: 2.5,
                ease: [0.16, 1, 0.3, 1],
                times: [0, 0.2, 0.4, 0.7, 1]
              }}
              style={{
                width: "8px",
                background: "linear-gradient(to bottom, rgba(168, 85, 247, 1), rgba(168, 85, 247, 0.8), rgba(168, 85, 247, 0.4), rgba(168, 85, 247, 0))",
                filter: "blur(3px)",
                boxShadow: `
                  0 0 20px rgba(168, 85, 247, 1),
                  0 0 40px rgba(168, 85, 247, 0.6)
                `,
              }}
            >
              {/* Gotas de tinta */}
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full"
                animate={{
                  scale: [0, 1.5, 2, 0],
                  opacity: [0, 0.8, 0.4, 0]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                  times: [0, 0.3, 0.7, 1]
                }}
                style={{
                  background: "radial-gradient(circle, rgba(168, 85, 247, 0.8), transparent)",
                  filter: "blur(4px)",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Rastro de tinta vertical com física melhorada */}
      <motion.div
        className="fixed left-1/2 top-0 -translate-x-1/2 z-[55] pointer-events-none origin-top"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ 
          scaleY: 1, 
          opacity: [0, 0.8, 0.6, 0.4],
          width: ["4px", "6px", "8px", "12px"]
        }}
        transition={{
          scaleY: {
            duration: 2.2,
            ease: [0.22, 1, 0.36, 1],
          },
          opacity: {
            duration: 2.5,
            times: [0, 0.3, 0.6, 1]
          },
          width: {
            duration: 2.2,
            ease: "easeOut",
            times: [0, 0.3, 0.6, 1]
          }
        }}
        style={{
          height: "100vh",
          background: `
            linear-gradient(to bottom, 
              transparent, 
              rgba(168, 85, 247, 0.3) 5%, 
              rgba(168, 85, 247, 0.7) 25%,
              rgba(168, 85, 247, 0.8) 50%, 
              rgba(168, 85, 247, 0.6) 75%,
              rgba(168, 85, 247, 0.3) 90%,
              transparent
            )
          `,
          filter: "blur(5px)",
          boxShadow: `
            0 0 30px rgba(168, 85, 247, 0.8),
            0 0 60px rgba(168, 85, 247, 0.4)
          `,
        }}
      />

      {/* Partículas de tinta flutuando */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed z-[54] pointer-events-none rounded-full"
          initial={{
            left: "50%",
            top: `${20 + i * 15}%`,
            opacity: 0,
            scale: 0
          }}
          animate={{
            left: `${50 + (i % 2 === 0 ? 1 : -1) * (Math.random() * 8 + 2)}%`,
            top: `${20 + i * 15 + Math.random() * 10}%`,
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{
            duration: 1.5 + Math.random(),
            delay: 0.3 + i * 0.15,
            ease: "easeOut"
          }}
          style={{
            width: `${8 + Math.random() * 8}px`,
            height: `${8 + Math.random() * 8}px`,
            background: "radial-gradient(circle, rgba(168, 85, 247, 0.9), rgba(168, 85, 247, 0.3))",
            filter: "blur(2px)",
            boxShadow: "0 0 15px rgba(168, 85, 247, 0.6)"
          }}
        />
      ))}
    </>
  );
}
