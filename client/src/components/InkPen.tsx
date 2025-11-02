import { motion } from "framer-motion";
import { Paintbrush } from "lucide-react";

interface InkPenProps {
  isActive: boolean;
}

export default function InkPen({ isActive }: InkPenProps) {
  if (!isActive) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: "-10%" }}
        animate={{
          opacity: [0, 1, 1, 1],
          y: ["-10%", "0%", "50%", "110%"],
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          times: [0, 0.1, 0.5, 1]
        }}
        className="fixed left-1/2 -translate-x-1/2 z-[60] pointer-events-none"
        style={{
          filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.4))",
        }}
      >
        <div className="relative" style={{ transformStyle: "preserve-3d" }}>
          <motion.div
            animate={{
              rotateY: [0, 360],
              rotateX: [10, 15, 10],
            }}
            transition={{
              rotateY: { duration: 3, repeat: Infinity, ease: "linear" },
              rotateX: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-28 h-28 relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/60 rounded-2xl"
              style={{
                transform: "translateZ(20px) rotateZ(0deg)",
                boxShadow: "0 0 40px rgba(168, 85, 247, 0.9), inset 0 -10px 20px rgba(0,0,0,0.2)",
              }}
            >
              <Paintbrush className="w-16 h-16 text-primary-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[0deg]" />
            </div>
            
            <div
              className="absolute inset-0 bg-primary/40 rounded-2xl blur-lg"
              style={{
                transform: "translateZ(-8px)",
              }}
            />

            <motion.div
              className="absolute top-full left-1/2 -translate-x-1/2 w-3 origin-top"
              animate={{
                height: ["0px", "100px", "200px", "150px"],
                opacity: [0, 0.8, 0.5, 0]
              }}
              transition={{
                duration: 3,
                ease: "easeOut",
              }}
              style={{
                background: "linear-gradient(to bottom, rgba(168, 85, 247, 0.9), rgba(168, 85, 247, 0.6), rgba(168, 85, 247, 0))",
                filter: "blur(2px)",
                boxShadow: "0 0 15px rgba(168, 85, 247, 0.8)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="fixed left-1/2 top-0 w-1 h-full -translate-x-1/2 z-[55] pointer-events-none origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{
          duration: 2.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(168, 85, 247, 0.4) 10%, rgba(168, 85, 247, 0.6) 50%, rgba(168, 85, 247, 0.4) 90%, transparent)",
          filter: "blur(4px)",
          boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)",
        }}
      />
    </>
  );
}
