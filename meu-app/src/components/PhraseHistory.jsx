import { motion, AnimatePresence } from "framer-motion";

export default function PhraseHistory({ history }) {
  if (history.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="w-full max-w-2xl mx-auto mt-6 md:mt-12 px-2"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground text-center mb-6 font-inter">
        Amor em todas as línguas
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <AnimatePresence>
          {history.map((item, i) => (
            <motion.div
              key={item.phrase + i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="group relative"
            >
              <div className="px-4 py-2 rounded-full bg-card border border-border shadow-sm
                hover:shadow-md hover:border-primary/30 hover:bg-accent/50 
                transition-all duration-300 cursor-default"
              >
                <span className="mr-2">{item.flag}</span>
                <span className="text-sm font-playfair text-foreground/80 group-hover:text-primary transition-colors">
                  {item.phrase}
                </span>
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-foreground text-background 
                text-xs font-inter opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                {item.language}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}