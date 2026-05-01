import React from "react";
import { motion } from "motion/react";

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-muted w-fit animate-in fade-in slide-in-from-bottom-2">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1, delay: 0 }}
        className="h-2 w-2 rounded-full bg-muted-foreground/40"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
        className="h-2 w-2 rounded-full bg-muted-foreground/40"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
        className="h-2 w-2 rounded-full bg-muted-foreground/40"
      />
    </div>
  );
}
