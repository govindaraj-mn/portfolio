"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Activity, Inbox, Mail } from "lucide-react";
import { ExplainerPlayer, Typewriter, type ExplainerMode, type ExplainerStep } from "./ExplainerPlayer";
import { cn } from "@/lib/cn";

const steps: ExplainerStep[] = [
  { label: "Ticket arrives", caption: "A new support ticket arrives. Only the subject and body are used — never the resolution." },
  { label: "Features", caption: "TF-IDF turns the text into weighted terms: words that are distinctive for this ticket count most." },
  { label: "Score", caption: "A linear SVM scores all four classes. Incident and Problem are close — the hardest boundary in this data." },
  { label: "Route", caption: "The top class routes the ticket to the right queue, with the decision margin kept for routing rules." },
  { label: "Serve", caption: "It all runs as a FastAPI service on Kubernetes, with health checks, autoscaling and Prometheus metrics.", duration: 5200 },
];

const TERMS = [
  { word: "synchronize", w: 0.92 },
  { word: "database", w: 0.74 },
  { word: "unable", w: 0.55 },
  { word: "problem", w: 0.38 },
  { word: "app", w: 0.22 },
];

const CLASSES = [
  { name: "Incident", score: 0.86, top: true },
  { name: "Problem", score: 0.71 },
  { name: "Request", score: 0.22 },
  { name: "Change", score: 0.12 },
];

const spring = { type: "spring", stiffness: 240, damping: 28 } as const;

function TicketChip({ big }: { big: boolean }) {
  return (
    <motion.div
      layoutId="ticket"
      transition={spring}
      className={cn("rounded-xl border border-white/12 bg-ink/90", big ? "mx-auto max-w-md p-5" : "px-3 py-2")}
    >
      <motion.p layout="position" className="flex items-center gap-2 text-[13px] font-medium text-paper">
        <Mail className="size-3.5 text-gold" />
        Database synchronization problem
      </motion.p>
      {big && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-sm text-mist">
          App unable to synchronize data.
        </motion.p>
      )}
    </motion.div>
  );
}

function Scene({ step, reduce }: { step: number; reduce: boolean }) {
  return (
    <LayoutGroup>
      <AnimatePresence mode="popLayout" initial={false}>
        {step === 0 && (
          <motion.div key="s0" exit={{ opacity: 0 }} className="pt-6">
            <p className="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-fog">Incoming · support inbox</p>
            <TicketChip big />
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="s1" exit={{ opacity: 0 }} className="mx-auto max-w-xl">
            <TicketChip big={false} />
            <p className="mb-3 mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">TF-IDF term weights</p>
            <ul className="space-y-2">
              {TERMS.map((t, i) => (
                <motion.li
                  key={t.word}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 * i }}
                  className="grid grid-cols-[110px_1fr] items-center gap-3"
                >
                  <span className="rounded-md border border-white/10 bg-ink/80 px-2 py-1 font-mono text-[12px] text-paper">{t.word}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-white/5">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-gold-deep to-gold"
                      initial={{ width: 0 }}
                      animate={{ width: `${t.w * 100}%` }}
                      transition={{ delay: 0.15 * i + 0.2, duration: 0.8 }}
                    />
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="s2" exit={{ opacity: 0 }} className="mx-auto max-w-xl">
            <TicketChip big={false} />
            <p className="mb-3 mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">Linear SVM · class scores</p>
            <ul className="space-y-3">
              {CLASSES.map((c, i) => (
                <li key={c.name} className="grid grid-cols-[80px_1fr] items-center gap-3">
                  <span className={cn("text-sm", c.top ? "text-paper" : "text-mist")}>{c.name}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-white/5">
                    <motion.span
                      className={cn("block h-full rounded-full", c.top ? "bg-gradient-to-r from-gold-deep via-gold to-gold-soft" : "bg-white/25")}
                      initial={{ width: 0 }}
                      animate={{ width: `${c.score * 100}%` }}
                      transition={{ delay: 0.12 * i, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </span>
                </li>
              ))}
            </ul>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-4 text-xs text-mist">
              96% of the model&apos;s errors are Incident ↔ Problem confusion — traced to overlapping labels in the dataset.
            </motion.p>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="s3" exit={{ opacity: 0 }} className="pt-2">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CLASSES.map((c) => (
              <div
                key={c.name}
                className={cn(
                  "flex min-h-[150px] flex-col rounded-xl border p-3",
                  c.top ? "border-gold/50 bg-gold/[0.06] shadow-[0_0_40px_-15px_rgba(201,169,110,0.7)]" : "border-white/10 bg-ink/70",
                )}
              >
                <p className="flex items-center gap-2 text-[13px] text-paper">
                  <Inbox className={cn("size-3.5", c.top ? "text-gold" : "text-mist")} />
                  {c.name}
                </p>
                <p className="mt-1 text-[11px] text-fog">
                  {{ Incident: "→ on-call / RAG", Problem: "→ root-cause analysis", Request: "→ workflow", Change: "→ approval" }[c.name]}
                </p>
                <div className="mt-auto pt-3">{c.top && <TicketChip big={false} />}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-mist">Downstream destinations are the routing planned in the project roadmap.</p>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key="s4" exit={{ opacity: 0 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-4 md:grid-cols-2">
            <pre className="min-h-[200px] whitespace-pre-wrap rounded-xl border border-white/10 bg-[#03050a] p-4 font-mono text-[11.5px] leading-relaxed text-paper/90">
              <Typewriter
                reduce={reduce}
                text={`POST /predict
{ "subject": "Database synchronization problem",
  "body": "App unable to synchronize data." }

200 OK
{ "prediction": "Incident",
  "decision_margin": …,
  "class_scores": { … } }`}
              />
            </pre>
            <div className="space-y-2.5">
              {[
                ["Image", "python:3.11-slim · non-root · 3.1 MB model"],
                ["Probes", "/health liveness · /ready readiness"],
                ["Scaling", "HPA 2–5 pods at 70% CPU"],
                ["Metrics", "/metrics → Prometheus → Grafana"],
              ].map(([k, v], i) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 * i + 0.3 }}
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink/80 px-3 py-2.5"
                >
                  <Activity className="size-3.5 shrink-0 text-gold" />
                  <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-fog">{k}</span>
                  <span className="text-[12.5px] text-paper/90">{v}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}

export function TicketExplainer(mode: ExplainerMode) {
  return (
    <ExplainerPlayer
      {...mode}
      title="How a ticket gets classified and routed"
      steps={steps}
      render={(step, reduce) => <Scene step={step} reduce={reduce} />}
      note="Animated illustration. Term weights and class scores are illustrative, not real model output; the request shape and deployment details come from the repository."
    />
  );
}
