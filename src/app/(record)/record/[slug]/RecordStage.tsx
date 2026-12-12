"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectExplainer } from "@/components/explainers/ProjectExplainer";

declare global {
  interface Window {
    __startExplainer?: () => void;
    __explainerDone?: boolean;
  }
}

type Card = {
  index: string;
  title: string;
  codename: string;
  category: string;
  status: string;
  name: string;
  role: string;
  github: string;
  repo: string | null;
};

type Phase = "idle" | "intro" | "explainer" | "outro" | "done";

const INTRO_MS = 3400;
const OUTRO_MS = 4200;
const ease = [0.16, 1, 0.3, 1] as const;

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
      <circle cx="16" cy="16" r="3" fill="#c9a96e" />
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="#c9a96e" strokeOpacity=".55" strokeWidth="1" />
      <circle cx="16" cy="6.5" r="1.6" fill="#f3efe6" />
      <circle cx="24.2" cy="20.8" r="1.6" fill="#f3efe6" />
      <circle cx="7.8" cy="20.8" r="1.6" fill="#f3efe6" />
    </svg>
  );
}

/**
 * Waits for the recorder to call window.__startExplainer(), then plays
 * title card → explainer (once) → closing card, and sets window.__explainerDone.
 */
export function RecordStage({ slug, card }: { slug: string; card: Card }) {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    window.__explainerDone = false;
    window.__startExplainer = () => setPhase("intro");
    return () => {
      delete window.__startExplainer;
    };
  }, []);

  useEffect(() => {
    if (phase === "intro") {
      const t = setTimeout(() => setPhase("explainer"), INTRO_MS);
      return () => clearTimeout(t);
    }
    if (phase === "outro") {
      const t = setTimeout(() => {
        setPhase("done");
        window.__explainerDone = true;
      }, OUTRO_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <div className="relative grid h-screen place-items-center overflow-hidden bg-ink px-10">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,#101c38_0%,#060a14_55%,#04060c_85%)]" />
      <div aria-hidden className="absolute inset-0 grid-lines opacity-60 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />

      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <motion.section
            key="intro"
            className="relative max-w-4xl text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.5 } }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="font-mono text-[13px] uppercase tracking-[0.26em] text-gold"
            >
              Case study {card.index} · {card.category}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease }}
              className="mt-7 font-display text-[4.4rem] leading-[1.02] text-paper"
            >
              {card.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-5 text-xl text-mist"
            >
              <span className="text-gold-gradient italic font-display text-2xl">How it works</span> — in 30 seconds
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-fog"
            >
              {card.codename} · {card.status}
            </motion.p>
          </motion.section>
        )}

        {phase === "explainer" && (
          <motion.div
            key="explainer"
            className="relative h-[650px] w-full max-w-[1120px]"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 0.8, ease }}
          >
            <ProjectExplainer slug={slug} variant="video" onComplete={() => setPhase("outro")} />
          </motion.div>
        )}

        {(phase === "outro" || phase === "done") && (
          <motion.section
            key="outro"
            className="relative text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease }}
              className="mx-auto grid size-16 place-items-center rounded-full border border-gold/40 bg-navy-900"
            >
              <Mark />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease }}
              className="mt-8 font-display text-[3.6rem] leading-none text-paper"
            >
              {card.name}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-4 font-mono text-[13px] uppercase tracking-[0.26em] text-gold"
            >
              {card.role}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-10 space-y-2 font-mono text-[15px] text-mist"
            >
              {card.repo && (
                <p>
                  <span className="text-fog">Code&nbsp;&nbsp;</span>
                  <span className="text-paper">{card.repo}</span>
                </p>
              )}
              <p>
                <span className="text-fog">More&nbsp;&nbsp;</span>
                <span className="text-paper">{card.github}</span>
              </p>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
