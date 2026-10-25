"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export default function UiuxRoadList({ steps }: { steps: ReactNode[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: .001 });
  const n = Math.max(steps.length, 1);
  let d = "M22 0";
  for (let i = 0; i < n; i++) {
    const y0 = (i / n) * 1000, y1 = ((i + 1) / n) * 1000, side = i % 2 ? 4 : 40;
    d += ` C${side} ${y0 + (y1 - y0) * .25} ${side} ${y0 + (y1 - y0) * .75} 22 ${y1}`;
  }
  return (
    <ol ref={ref} className="ux-road-list">
      <svg className="ux-road-curve" viewBox="0 0 44 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ux-road-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb1ff" /><stop offset=".35" stopColor="#c6e04a" /><stop offset=".7" stopColor="#b6a3ff" /><stop offset="1" stopColor="#7fd3bb" />
          </linearGradient>
        </defs>
        <path d={d} className="ux-road-curve-bg" vectorEffect="non-scaling-stroke" />
        <motion.path d={d} className="ux-road-curve-fg" vectorEffect="non-scaling-stroke" style={{ pathLength: reduce ? 1 : progress }} />
      </svg>
      {steps.map((step, i) => (
        <motion.li
          key={i}
          id={`ux-step-${i + 1}`}
          className="ux-road-step"
          initial={reduce ? false : { opacity: 0, x: i % 2 ? 36 : -36, y: 24, scale: .97 }}
          whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: .3 }}
          transition={{ type: "spring", stiffness: 120, damping: 18, delay: .05 }}
        >
          {step}
        </motion.li>
      ))}
    </ol>
  );
}