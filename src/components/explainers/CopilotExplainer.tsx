"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, Database, Loader2, MapPin, User } from "lucide-react";
import { useEffect, useState } from "react";
import { ExplainerPlayer, Typewriter, type ExplainerMode, type ExplainerStep } from "./ExplainerPlayer";
import { cn } from "@/lib/cn";

const steps: ExplainerStep[] = [
  { label: "Ask", caption: "A field salesperson asks the coach a plain-language question on their phone." },
  { label: "Classify", caption: "Deterministic rules classify the intent — no model guesswork about what was asked." },
  { label: "Call tools", caption: "Read-only tools fetch data, scoped to this salesperson's territory. Every call is streamed to the screen." },
  { label: "Rank", caption: "The next-best-action engine ranks retailers with a transparent weighted score and plain reasons." },
  { label: "Answer", caption: "The answer explains the tool results with citations. Numbers come from the tools — never from the model.", duration: 5600 },
];

const TOOLS = [
  { name: "Next best actions", rows: "ranked actions" },
  { name: "Open recommendations", rows: "value & evidence" },
  { name: "Overdue follow-ups", rows: "due dates" },
];

const RETAILERS = [
  { name: "Sri Balaji Kirana", score: 0.82, reason: "Replenishment due — usual cycle ~14 days" },
  { name: "Green Leaf Mart", score: 0.71, reason: "Overdue follow-up from last visit" },
  { name: "Om Sai Provisions", score: 0.64, reason: "Sales declining — category gap vs similar stores" },
];

function ToolRow({ name, rows, delay }: { name: string; rows: string; delay: number }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), delay + 900);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000 }}
      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-ink/80 px-3 py-2 text-[12.5px]"
    >
      <Database className="size-3.5 shrink-0 text-gold" />
      <span className="flex-1 text-paper">{name}</span>
      <span className="hidden font-mono text-[10px] text-fog sm:inline">territory-scoped</span>
      {done ? (
        <span className="flex items-center gap-1 text-[11px] text-gold-soft">
          <Check className="size-3.5" /> {rows}
        </span>
      ) : (
        <Loader2 className="size-3.5 animate-spin text-mist" />
      )}
    </motion.li>
  );
}

function Bubble({ who, children }: { who: "user" | "bot"; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex items-end gap-2", who === "user" ? "justify-end" : "justify-start")}
    >
      {who === "bot" && (
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
          <Bot className="size-3.5" />
        </span>
      )}
      <div
        className={cn(
          "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
          who === "user" ? "rounded-br-sm bg-paper text-ink" : "rounded-bl-sm border border-white/10 bg-navy-800 text-paper",
        )}
      >
        {children}
      </div>
      {who === "user" && (
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 text-mist">
          <User className="size-3.5" />
        </span>
      )}
    </motion.div>
  );
}

const ANSWER =
  "Start with Sri Balaji Kirana [1] — replenishment is due on its usual 14-day cycle. Then close the overdue follow-up at Green Leaf Mart [2], and check the category gap at Om Sai Provisions [3].";

function Scene({ step, reduce }: { step: number; reduce: boolean }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[1fr_1fr]">
      {/* Phone-style chat */}
      <div className="rounded-[26px] border border-white/10 bg-ink/80 p-3.5">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog">AI Sales Coach</span>
          <span className="flex items-center gap-1 text-[10px] text-mist">
            <MapPin className="size-3" /> Territory 07
          </span>
        </div>
        <div className="flex min-h-[230px] flex-col justify-end gap-3">
          <Bubble who="user">Which retailers should I visit today?</Bubble>
          {step >= 4 && (
            <Bubble who="bot">
              <Typewriter text={ANSWER} reduce={reduce} />
            </Bubble>
          )}
          {step >= 1 && step < 4 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 pl-9 text-[11px] text-mist">
              <Loader2 className="size-3 animate-spin" /> Working…
            </motion.p>
          )}
        </div>
      </div>

      {/* Behind the scenes */}
      <div className="min-w-0">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">Behind the scenes</p>
        <AnimatePresence mode="wait" initial={false}>
          {step === 0 && (
            <motion.p key="0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm leading-relaxed text-mist">
              The question goes to a LangGraph agent: classify → call tools → synthesize.
            </motion.p>
          )}
          {step === 1 && (
            <motion.div key="1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              <div className="rounded-lg border border-gold/40 bg-gold/[0.06] px-3 py-2.5 text-[13px] text-paper">
                Intent → <span className="text-gold-soft">visit priority</span>
              </div>
              <p className="text-xs text-mist">Keyword rules, not an LLM — predictable and testable.</p>
            </motion.div>
          )}
          {step === 2 && (
            <motion.ul key="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              {TOOLS.map((t, i) => (
                <ToolRow key={t.name} name={t.name} rows={t.rows} delay={i * 700} />
              ))}
            </motion.ul>
          )}
          {step >= 3 && (
            <motion.ol key="3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              {RETAILERS.map((r, i) => (
                <motion.li
                  key={r.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: step === 3 ? 0.2 * i : 0 }}
                  className="rounded-lg border border-white/10 bg-ink/80 p-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-gold">[{i + 1}]</span>
                    <span className="flex-1 truncate text-[13px] text-paper">{r.name}</span>
                    <span className="font-mono text-[11px] text-gold-soft">{Math.round(r.score * 100)}</span>
                  </div>
                  <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/5">
                    <motion.span
                      className="block h-full bg-gradient-to-r from-gold-deep to-gold"
                      initial={{ width: step === 3 ? 0 : `${r.score * 100}%` }}
                      animate={{ width: `${r.score * 100}%` }}
                      transition={{ delay: 0.2 * i + 0.2, duration: 0.8 }}
                    />
                  </span>
                  <p className="mt-1.5 text-[11.5px] text-mist">{r.reason}</p>
                </motion.li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function CopilotExplainer(mode: ExplainerMode) {
  return (
    <ExplainerPlayer
      {...mode}
      title="How the AI sales coach answers a question"
      steps={steps}
      render={(step, reduce) => <Scene step={step} reduce={reduce} />}
      note="Animated illustration with fictional retailers and scores — the product itself runs on synthetic data. Flow and safeguards match the repository."
    />
  );
}
