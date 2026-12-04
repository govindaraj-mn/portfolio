"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { processSteps } from "@/content/home";

const SIZE = 280;
const C = SIZE / 2;
const R = 104;

/** Animated loop: Discover → Architect → Build → Deploy → Optimise → back to Discover. */
export function ProcessLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % processSteps.length), 2600);
    return () => clearInterval(t);
  }, [inView, reduce]);

  const points = processSteps.map((_, i) => {
    const a = (i / processSteps.length) * Math.PI * 2 - Math.PI / 2;
    return { x: C + Math.cos(a) * R, y: C + Math.sin(a) * R };
  });
  const circumference = 2 * Math.PI * R;
  const progress = (active + 1) / processSteps.length;
  const current = processSteps[active];

  return (
    <div ref={ref} className="mt-12 flex items-center gap-8">
      <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full -rotate-90" aria-hidden>
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <motion.circle
            cx={C}
            cy={C}
            r={R}
            fill="none"
            stroke="url(#loop-grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset: circumference * (1 - progress) }}
            transition={{ duration: reduce ? 0 : 1, ease: [0.16, 1, 0.3, 1] }}
          />
          <defs>
            <linearGradient id="loop-grad" x1="0" x2="1">
              <stop offset="0%" stopColor="#8f7444" />
              <stop offset="100%" stopColor="#e6d3a5" />
            </linearGradient>
          </defs>
        </svg>

        {points.map((p, i) => (
          <button
            key={processSteps[i].title}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${processSteps[i].step} ${processSteps[i].title}`}
            aria-pressed={i === active}
            className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-mono text-[11px] transition-all duration-500"
            style={{
              left: p.x,
              top: p.y,
              borderColor: i === active ? "rgba(201,169,110,0.9)" : "rgba(255,255,255,0.15)",
              background: i === active ? "#c9a96e" : "#04060c",
              color: i === active ? "#04060c" : i < active ? "#c9a96e" : "#6c7488",
              boxShadow: i === active ? "0 0 30px -4px rgba(201,169,110,0.7)" : "none",
            }}
          >
            {processSteps[i].step}
          </button>
        ))}

        <div className="absolute inset-0 grid place-items-center text-center" aria-live="off">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="max-w-[130px]"
            >
              <p className="font-display text-3xl text-paper">{current.title}</p>
              <p className="mt-1 text-[11.5px] leading-snug text-mist">{current.lead}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="hidden max-w-[210px] text-sm leading-relaxed text-mist xl:block">
        The loop doesn&apos;t end at deployment — what you learn in <span className="text-paper">Optimise</span> feeds the next round of{" "}
        <span className="text-paper">Discover</span>.
      </p>
    </div>
  );
}
