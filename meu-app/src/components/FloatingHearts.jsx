import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function FloatingHearts({ hearts }) {
  return (
    <AnimatePresence>
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ 
            opacity: 1, 
            y: 0, 
            x: heart.x, 
            scale: heart.scale 
          }}
          animate={{ 
            opacity: 0, 
            y: -300, 
            x: heart.x + (Math.random() - 0.5) * 100,
            rotate: (Math.random() - 0.5) * 60
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute bottom-32 pointer-events-none"
          style={{ left: `${heart.startX}%` }}
        >
          <Heart 
            className="text-primary fill-primary" 
            style={{ 
              width: `${16 + heart.scale * 16}px`, 
              height: `${16 + heart.scale * 16}px`,
              opacity: 0.6 + heart.scale * 0.4
            }} 
          />
        </motion.div>
      ))}
    </AnimatePresence>
  );
}