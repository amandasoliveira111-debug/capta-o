"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type GlowButtonProps = ComponentProps<typeof Button>;

export function GlowButton({ className, children, ...props }: GlowButtonProps) {
  return (
    <motion.div
      className="inline-block"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button
        className={cn(
          "glow-primary glow-primary-hover font-heading font-semibold",
          className,
        )}
        {...props}
      >
        {children}
      </Button>
    </motion.div>
  );
}
