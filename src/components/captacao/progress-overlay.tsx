"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MICROCOPY } from "@/lib/constants/copy";

const STAGE_DURATION_MS = 750;

export function ProgressOverlay() {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIndex((i) => (i + 1) % MICROCOPY.progresso.length);
    }, STAGE_DURATION_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-primary/20 bg-card py-20 text-center">
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-4 text-4xl"
        aria-hidden
      >
        🦈
      </motion.div>
      <AnimatePresence mode="wait">
        <motion.p
          key={stageIndex}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="font-heading text-base font-medium text-foreground"
          role="status"
          aria-live="polite"
        >
          {MICROCOPY.progresso[stageIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
