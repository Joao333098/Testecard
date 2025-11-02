import { motion } from "framer-motion";
import { Pen } from "lucide-react";

interface InkPenProps {
  isActive: boolean;
}

export default function InkPen({ isActive }: InkPenProps) {
  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -100, y: -50 }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: [-100, 0, 400, 800],
        y: [-50, 0, 20, 40],
        rotate: [0, -15, -10, -5],
      }}
      transition={{
        duration: 2.5,
        times: [0, 0.2, 0.7, 1],
        ease: "easeInOut",
      }}
      className="fixed top-1/4 left-0 z-[60] pointer-events-none"
      style={{
        filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))",
      }}
    >
      <div className="relative" style={{ transformStyle: "preserve-3d" }}>
        <motion.div
          animate={{
            rotateY: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-24 h-24 relative"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/70 rounded-lg"
            style={{
              transform: "translateZ(20px)",
              boxShadow: "0 0 30px rgba(168, 85, 247, 0.6)",
            }}
          >
            <Pen className="w-16 h-16 text-primary-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          
          <div
            className="absolute inset-0 bg-primary/50 rounded-lg blur-sm"
            style={{
              transform: "translateZ(-5px)",
            }}
          />
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 2.5,
            ease: "easeOut",
          }}
          className="absolute top-1/2 left-full h-2 w-[500px] origin-left"
          style={{
            background: "linear-gradient(to right, rgba(168, 85, 247, 0.8), rgba(168, 85, 247, 0.4), transparent)",
            filter: "blur(3px)",
          }}
        />
      </div>
    </motion.div>
  );
}
