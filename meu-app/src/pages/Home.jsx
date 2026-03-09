import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import LovePhrase from "@/components/LovePhrase";
import PhraseHistory from "@/components/PhraseHistory";
import { LOVE_PHRASES } from "@/components/lovePhrases";

export default function Home() {
  const [currentPhrase, setCurrentPhrase] = useState(null);
  const [history, setHistory] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [isPressed, setIsPressed] = useState(false);
  const [availablePhrases, setAvailablePhrases] = useState([...LOVE_PHRASES]);

  const generatePhrase = useCallback(() => {
    let pool = availablePhrases.length > 0 ? availablePhrases : [...LOVE_PHRASES];
    
    if (availablePhrases.length === 0) {
      setAvailablePhrases([...LOVE_PHRASES]);
      pool = [...LOVE_PHRASES];
    }

    const randomIndex = Math.floor(Math.random() * pool.length);
    const selected = pool[randomIndex];

    const newPool = pool.filter((_, i) => i !== randomIndex);
    setAvailablePhrases(newPool);

    setCurrentPhrase(selected);
    setHistory(prev => {
      const exists = prev.some(p => p.phrase === selected.phrase);
      if (exists) return prev;
      return [selected, ...prev];
    });

    // Spawn floating hearts
    const newHearts = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 80,
      startX: 30 + Math.random() * 40,
      scale: 0.5 + Math.random() * 1,
    }));
    setHearts(prev => [...prev, ...newHearts]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 3000);
  }, [availablePhrases]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center px-4 py-10 pb-16">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-4 w-40 h-40 md:w-64 md:h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-4 w-48 h-48 md:w-80 md:h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[600px] md:h-[600px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      {/* Floating hearts */}
      <FloatingHearts hearts={hearts} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 md:gap-10 w-full max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-2 md:space-y-3 px-2"
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-primary/60" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-muted-foreground font-inter font-medium">
              Amor Universal
            </span>
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-primary/60" />
          </div>
          <h1 className="text-2xl md:text-4xl font-playfair font-bold text-foreground leading-tight">
            Diga <span className="text-primary italic">eu te amo</span> ao mundo
          </h1>
          <p className="text-muted-foreground font-inter font-light text-xs md:text-sm max-w-xs md:max-w-md mx-auto leading-relaxed">
            Descubra como expressar o amor em diferentes idiomas. 
            Cada clique revela uma nova forma de dizer o que o coração sente.
          </p>
        </motion.div>

        {/* Current phrase display */}
        <div className="min-h-[130px] md:min-h-[160px] flex items-center justify-center w-full px-2">
          {currentPhrase ? (
            <LovePhrase 
              phrase={currentPhrase.phrase} 
              language={currentPhrase.language} 
              flag={currentPhrase.flag} 
            />
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-muted-foreground/50 font-playfair italic text-lg md:text-xl text-center"
            >
              Aperte o botão e sinta o amor...
            </motion.p>
          )}
        </div>

        {/* Generate button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full flex justify-center px-6"
        >
          <Button
            onClick={() => {
              setIsPressed(true);
              generatePhrase();
              setTimeout(() => setIsPressed(false), 200);
            }}
            size="lg"
            className="group relative w-full max-w-xs md:w-auto px-10 py-6 md:py-7 text-base md:text-lg font-inter font-medium rounded-full 
              bg-primary hover:bg-primary/90 text-primary-foreground
              shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30
              transition-all duration-300 active:scale-95 touch-manipulation"
          >
            <motion.div
              animate={isPressed ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center gap-3"
            >
              <Heart className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
              <span>Dizer eu te amo</span>
              <Heart className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
            </motion.div>
          </Button>
        </motion.div>

        {/* Counter */}
        {history.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-muted-foreground font-inter text-center"
          >
            Você já disse eu te amo em{" "}
            <span className="text-primary font-semibold">{history.length}</span>{" "}
            {history.length === 1 ? "idioma" : "idiomas"} 💕
          </motion.p>
        )}

        {/* History */}
        <PhraseHistory history={history} />
      </div>
    </div>
  );
}