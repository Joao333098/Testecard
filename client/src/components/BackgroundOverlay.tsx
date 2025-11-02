import { motion, AnimatePresence } from "framer-motion";

interface BackgroundOverlayProps {
  isVisible: boolean;
}

export default function BackgroundOverlay({ isVisible }: BackgroundOverlayProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
          data-testid="background-overlay"
        />
      )}
    </AnimatePresence>
  );
}
