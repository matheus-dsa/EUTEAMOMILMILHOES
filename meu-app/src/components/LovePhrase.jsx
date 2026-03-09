import { motion } from "framer-motion";

export default function LovePhrase({ phrase, language, flag }) {
  if (!phrase) return null;

  return (
    <motion.div
      key={phrase + language}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
      className="text-center space-y-3"
    >
      <motion.span 
        className="text-5xl block"
        initial={{ rotateY: 90 }}
        animate={{ rotateY: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {flag}
      </motion.span>
      <motion.h2 
        className="text-3xl md:text-6xl font-playfair font-bold text-primary italic px-4 break-words text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {phrase}
      </motion.h2>
      <motion.p 
        className="text-sm md:text-lg text-muted-foreground font-inter font-light tracking-wide uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {language}
      </motion.p>
    </motion.div>
  );
}