import { motion } from "framer-motion";
import { Pen } from "lucide-react";

interface InkPenProps {
  isActive: boolean;
}

export default function InkPen({ isActive }: InkPenProps) {
  if (!isActive) return null;

  const zigzagPath = [
    { x: -100, y: 50 },
    { x: 100, y: 150 },
    { x: 250, y: 100 },
    { x: 400, y: 200 },
    { x: 550, y: 150 },
    { x: 700, y: 250 },
    { x: 850, y: 200 },
    { x: 1000, y: 300 },
    { x: 1150, y: 250 },
    { x: 1300, y: 350 },
  ];

  return (
    <>
      <motion.svg
        className="fixed inset-0 w-full h-full z-[55] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.path
          d={`M ${zigzagPath.map((point, i) => `${i === 0 ? '' : 'L '}${point.x} ${point.y}`).join(' ')}`}
          stroke="url(#inkGradient)"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 2.5, ease: "easeInOut" },
            opacity: { duration: 0.3 }
          }}
          style={{
            filter: "drop-shadow(0 0 8px rgba(168, 85, 247, 0.6)) drop-shadow(0 0 15px rgba(168, 85, 247, 0.4))",
          }}
        />
        <defs>
          <linearGradient id="inkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(168, 85, 247, 0)" />
            <stop offset="20%" stopColor="rgba(168, 85, 247, 0.8)" />
            <stop offset="50%" stopColor="rgba(168, 85, 247, 1)" />
            <stop offset="80%" stopColor="rgba(168, 85, 247, 0.8)" />
            <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
          </linearGradient>
        </defs>
      </motion.svg>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 1, 1, 1, 0],
          x: zigzagPath.map(p => p.x),
          y: zigzagPath.map(p => p.y - 30),
        }}
        transition={{
          duration: 2.5,
          ease: "easeInOut",
        }}
        className="fixed z-[60] pointer-events-none"
        style={{
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))",
        }}
      >
        <div className="relative" style={{ transformStyle: "preserve-3d" }}>
          <motion.div
            animate={{
              rotateY: [0, 360],
              rotateZ: [-15, -10, -15],
            }}
            transition={{
              rotateY: { duration: 2, repeat: Infinity, ease: "linear" },
              rotateZ: { duration: 0.5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-20 h-20 relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/70 rounded-xl"
              style={{
                transform: "translateZ(15px)",
                boxShadow: "0 0 30px rgba(168, 85, 247, 0.8)",
              }}
            >
              <Pen className="w-12 h-12 text-primary-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-30deg]" />
            </div>
            
            <div
              className="absolute inset-0 bg-primary/50 rounded-xl blur-md"
              style={{
                transform: "translateZ(-5px)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
