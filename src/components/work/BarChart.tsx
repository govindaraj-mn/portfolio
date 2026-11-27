"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/content/projects";

type Chart = NonNullable<Project["chart"]>;

/** Horizontal bar chart. Bars start at `min` so differences are legible; the axis start is labelled. */
export function BarChart({ chart }: { chart: Chart }) {
  const reduce = useReducedMotion();
  const max = Math.max(...chart.bars.map((b) => b.value));
  const span = max - chart.min;
  return (
    <figure className="rounded-[22px] border border-white/[0.08] bg-navy-950 p-6 sm:p-8">
      <figcaption>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">{chart.title}</p>
        <p className="mt-2 text-sm text-mist">{chart.caption}</p>
      </figcaption>
      <table className="sr-only">
        <caption>{chart.title}</caption>
        <thead>
          <tr><th scope="col">Variant</th><th scope="col">Score</th></tr>
        </thead>
        <tbody>
          {chart.bars.map((b) => (
            <tr key={b.label}><th scope="row">{b.label}</th><td>{b.display}</td></tr>
          ))}
        </tbody>
      </table>
      <ul aria-hidden className="mt-8 space-y-4">
        {chart.bars.map((b, i) => {
          const pct = Math.max(4, ((b.value - chart.min) / span) * 100);
          return (
            <li key={b.label} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-5">
              <span className={`text-sm ${b.highlight ? "text-paper" : "text-mist"}`}>{b.label}</span>
              <div className="flex items-center gap-3">
                <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                  <motion.div
                    className={`absolute inset-y-0 left-0 rounded-full ${
                      b.highlight ? "bg-gradient-to-r from-gold-deep via-gold to-gold-soft" : "bg-white/20"
                    }`}
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
                    style={reduce ? { width: `${pct}%` } : undefined}
                  />
                </div>
                <span className={`w-16 text-right font-mono text-xs tabular-nums ${b.highlight ? "text-gold-soft" : "text-mist"}`}>
                  {b.display}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <p aria-hidden className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-fog">
        Axis starts at {chart.min}
        {chart.unit}
      </p>
    </figure>
  );
}
