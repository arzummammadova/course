"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  as?: "div" | "article";
};

export default function MotionReveal({ children, className, delay = 0, direction = "up", as = "div" }: Props) {
  const reduceMotion = useReducedMotion();
  const offset = direction === "left" ? { x: -34, y: 0 } : direction === "right" ? { x: 34, y: 0 } : { x: 0, y: 28 };
  const props = {
    className,
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, ...offset },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: reduceMotion ? 0 : 0.62, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  };
  return as === "article" ? <motion.article {...props}>{children}</motion.article> : <motion.div {...props}>{children}</motion.div>;
}
