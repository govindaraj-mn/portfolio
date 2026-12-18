"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";

export type ExplainerStep = { label: string; caption: string; duration?: number };

/** Options used when an explainer is rendered for video recording. */
export type ExplainerMode = {
  /** "video" plays once, hides the controls and calls onComplete at the end. */
  variant?: "default" | "video";
  onComplete?: () => void;
  /** "glass" lets a backdrop (the hero's 3D scene) glow through a frosted panel. */
  surface?: "solid" | "glass";
};

type Props = ExplainerMode & {
  title: string;
  steps: ExplainerStep[];
  render: (step: number, reduce: boolean) => ReactNode;
  note?: string;
};

const DEFAULT_MS = 3800;

/**
 * Keeps an element at the tallest height it has reached, so the panel doesn't grow and
 * shrink as steps change (which shifted everything laid out around it). Resets when the
 * width changes, since text wraps differently at another width.
 */
function useTallest<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [minHeight, setMinHeight] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let width = el.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (el.offsetWidth !== width) {
        width = el.offsetWidth;
        el.style.minHeight = "";
        setMinHeight(0);
      }
      const h = el.offsetHeight;
      setMinHeight((m) => (h > m ? h : m));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, minHeight || undefined] as const;
}
const HOLD_LAST_MS = 2600;

/**
 * A small "video player" for code-driven animations.
 * Auto-plays while on screen, loops, and can be paused or stepped through.
 * Under prefers-reduced-motion it starts paused so the viewer steps manually.
 */
export function ExplainerPlayer({
  title,
  steps,
  render,
  note = "Animated illustration with sample data — not a screen recording of the live system.",
  variant = "default",
  onComplete,
  surface = "solid",
}: Props) {
  const video = variant === "video";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = !!useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [runId, setRunId] = useState(0);
  const [stageRef, stageMin] = useTallest<HTMLDivElement>();
  const [captionRef, captionMin] = useTallest<HTMLDivElement>();

  useEffect(() => {
    if (reduce && !video) setPlaying(false);
  }, [reduce, video]);

  const active = playing && inView;
  const isLast = step === steps.length - 1;
  const ms = (steps[step]?.duration ?? DEFAULT_MS) + (isLast ? HOLD_LAST_MS : 0);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      if (video && isLast) {
        setPlaying(false);
        onComplete?.();
        return;
      }
      setStep((s) => (s + 1) % steps.length);
    }, ms);
    return () => clearTimeout(t);
  }, [active, step, ms, steps.length, runId, video, isLast, onComplete]);

  const goTo = (i: number) => {
    setStep(i);
    setRunId((r) => r + 1);
  };
  const toggle = () => {
    setPlaying((p) => !p);
    setRunId((r) => r + 1);
  };
  const replay = () => {
    setStep(0);
    setPlaying(true);
    setRunId((r) => r + 1);
  };

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-[22px] border",
        surface === "glass"
          ? "border-white/[0.12] bg-navy-950/45 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-[6px]"
          : "border-white/[0.08] bg-navy-950",
      )}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-3.5 sm:px-6">
        <p className="flex min-w-0 items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-mist">
          <span className={cn("size-1.5 shrink-0 rounded-full", active ? "animate-pulse bg-gold" : "bg-white/25")} aria-hidden />
          <span className="truncate">{title}</span>
        </p>
        <div className={cn("flex shrink-0 items-center gap-1.5", video && "hidden")}>
          <button
            type="button"
            onClick={replay}
            className="grid size-8 place-items-center rounded-full text-mist transition-colors hover:bg-white/5 hover:text-paper"
            aria-label="Replay from the start"
          >
            <RotateCcw className="size-3.5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={toggle}
            className="grid size-8 place-items-center rounded-full border border-white/15 text-paper transition-colors hover:border-gold hover:text-gold"
            aria-label={playing ? "Pause animation" : "Play animation"}
          >
            {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Step rail */}
      <ol className="grid border-b border-white/[0.07]" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => {
          const current = i === step;
          const done = i < step;
          return (
            <li key={s.label} className="border-r border-white/[0.05] last:border-r-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={current ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.label}`}
                className="group relative flex w-full flex-col items-start gap-1 px-3 py-3 text-left transition-colors hover:bg-white/[0.02] sm:px-4"
              >
                <span className={cn("font-mono text-[10px]", current ? "text-gold" : done ? "text-gold/60" : "text-fog")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={cn("hidden text-[12.5px] leading-tight sm:block", current ? "text-paper" : "text-mist group-hover:text-paper")}>
                  {s.label}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]" aria-hidden>
                  {done && <span className="absolute inset-0 bg-gold/50" />}
                  {current && (
                    <span
                      key={`${step}-${runId}`}
                      className="absolute inset-0 origin-left bg-gold"
                      style={{
                        animation: `explainer-progress ${ms}ms linear forwards`,
                        animationPlayState: active ? "running" : "paused",
                      }}
                    />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Stage */}
      <div
        ref={stageRef}
        aria-hidden
        style={{ minHeight: stageMin }}
        className="relative min-h-[380px] overflow-hidden p-5 sm:min-h-[360px] sm:p-8"
      >
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
        <div className="relative">{render(step, reduce)}</div>
      </div>

      {/* Caption */}
      <div
        ref={captionRef}
        style={{ minHeight: captionMin }}
        className={cn(
          "flex flex-col gap-2 border-t border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6",
          surface === "glass" && "bg-navy-950/70",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="text-[15px] leading-snug text-paper"
          >
            <span className="mr-2 font-mono text-xs text-gold sm:hidden">{steps[step].label} —</span>
            {steps[step].caption}
          </motion.p>
        </AnimatePresence>
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-fog">Sample data</p>
      </div>

      {/* Full text for screen readers */}
      <div className="sr-only">
        <p>{note}</p>
        <ol>
          {steps.map((s) => (
            <li key={s.label}>
              {s.label}: {s.caption}
            </li>
          ))}
        </ol>
      </div>
      <p className="border-t border-white/[0.05] px-5 py-2.5 text-[11.5px] text-fog sm:px-6" aria-hidden>
        {note}
      </p>
    </div>
  );
}

/** Reveals text a few characters at a time. */
export function Typewriter({ text, reduce, cps = 90 }: { text: string; reduce: boolean; cps?: number }) {
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) {
      setN(text.length);
      return;
    }
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id);
          return v;
        }
        return v + 2;
      });
    }, 2000 / cps);
    return () => clearInterval(id);
  }, [text, reduce, cps]);
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-gold" />}
    </>
  );
}
