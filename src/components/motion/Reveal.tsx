import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, revealTransition, viewportOnce } from "@/lib/animations";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Fades content up once when it enters the viewport. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </motion.div>
  );
}
