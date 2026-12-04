"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { AlertTriangle, Check, FileText, Search, Type } from "lucide-react";
import { ExplainerPlayer, Typewriter, type ExplainerMode, type ExplainerStep } from "./ExplainerPlayer";
import { cn } from "@/lib/cn";

const steps: ExplainerStep[] = [
  { label: "Alert fires", caption: "An alert fires. Only its title and summary are used as the question, so the answer isn't leaked." },
  { label: "Retrieve", caption: "Two searches run in parallel: dense (meaning) and BM25 (exact keywords), each over incident evidence." },
  { label: "Fuse", caption: "Reciprocal-rank fusion merges both rankings — documents both searches agree on rise to the top." },
  { label: "Re-rank", caption: "MMR picks a diverse top-5 and pushes down a look-alike scenario from the same incident family." },
  { label: "Diagnose", caption: "The LLM writes a diagnosis using only those five documents, citing each claim — or says the evidence is insufficient.", duration: 6200 },
];

type Doc = { id: string; name: string; kind: string; dense: number; bm25: number; fused: number; keep: boolean };

const DOCS: Doc[] = [
  { id: "events", name: "k8s_events.json", kind: "Event", dense: 1, bm25: 3, fused: 1, keep: true },
  { id: "logs", name: "gateway pod logs", kind: "Logs", dense: 2, bm25: 4, fused: 2, keep: true },
  { id: "alert", name: "GatewayLatencyP99 alert", kind: "Alert", dense: 5, bm25: 1, fused: 3, keep: true },
  { id: "confuser", name: "latency_spike · other variant", kind: "Look-alike", dense: 3, bm25: 2, fused: 4, keep: false },
  { id: "transit", name: "upstream transit metrics", kind: "Metrics", dense: 4, bm25: 6, fused: 5, keep: true },
  { id: "chaos", name: "networkchaos/delay-gateway", kind: "Config", dense: 6, bm25: 5, fused: 6, keep: true },
];

const spring = { type: "spring", stiffness: 260, damping: 30 } as const;

function AlertCard({ compact }: { compact: boolean }) {
  return (
    <motion.div
      layoutId="incident-alert"
      transition={spring}
      className={cn(
        "rounded-xl border border-[#f0a38c]/30 bg-[#f0a38c]/[0.05]",
        compact ? "flex items-center gap-3 px-3.5 py-2.5" : "mx-auto max-w-md p-6",
      )}
    >
      <motion.div layout="position" className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#f6c3b4]">
        <AlertTriangle className="size-3.5" />
        Critical · GatewayLatencyP99
      </motion.div>
      {compact ? (
        <motion.p layout="position" className="truncate text-xs text-mist">
          p99 1520ms · upstream transit inflation
        </motion.p>
      ) : (
        <>
          <p className="mt-4 font-display text-5xl text-paper">1520<span className="text-2xl text-mist">ms</span></p>
          <p className="mt-1 text-sm text-mist">p99 latency on the gateway</p>
          <div className="mt-5 rounded-lg border border-white/10 bg-ink/70 p-3 text-[13px] leading-relaxed text-paper/90">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold">Query</span>
            <br />
            Gateway p99 latency 1520ms with upstream transit inflation. What is the likely cause?
          </div>
        </>
      )}
    </motion.div>
  );
}

function DocRow({
  doc,
  rank,
  layoutId,
  state,
  className,
}: {
  doc: Doc;
  rank: number;
  layoutId: string;
  state?: "keep" | "drop";
  className?: string;
}) {
  return (
    <motion.li
      layoutId={layoutId}
      transition={spring}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: state === "drop" ? 0.4 : 1, x: 0 }}
      exit={{ opacity: 0 }}
      className={cn(
        "flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-[12.5px]",
        state === "keep" ? "border-gold/40 bg-gold/[0.06]" : "border-white/10 bg-ink/80",
        className,
      )}
    >
      <span className="w-4 shrink-0 font-mono text-[10px] text-fog">{rank}</span>
      <FileText className={cn("size-3.5 shrink-0", state === "keep" ? "text-gold" : "text-mist")} />
      <span className={cn("min-w-0 flex-1 truncate", state === "drop" ? "text-mist line-through" : "text-paper")}>{doc.name}</span>
      <span className="hidden shrink-0 font-mono text-[9.5px] uppercase tracking-[0.1em] text-fog sm:inline">{doc.kind}</span>
      {state === "keep" && <Check className="size-3.5 shrink-0 text-gold" />}
    </motion.li>
  );
}

function Column({ title, icon: Icon, docs, by, prefix }: { title: string; icon: typeof Search; docs: Doc[]; by: "dense" | "bm25"; prefix: string }) {
  const sorted = [...docs].sort((a, b) => a[by] - b[by]);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
      <p className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
        <Icon className="size-3.5" /> {title}
      </p>
      <ul className="space-y-1.5">
        {sorted.map((d, i) => (
          <DocRow key={d.id} doc={d} rank={i + 1} layoutId={`${prefix}-${d.id}`} className={i >= 4 ? "hidden sm:flex" : undefined} />
        ))}
      </ul>
    </motion.div>
  );
}

const DIAGNOSIS = `ROOT CAUSE  Network chaos delay injected on all gateway pods (1500ms ± 200ms via tc netem).

EVIDENCE    [1] NetworkChaosInjected event for delay-gateway
            [3] GatewayLatencyP99 firing at 1520ms
            [4] Upstream transit +1446ms, 0% packet loss

CONFIDENCE  High

LIMITS      Evidence doesn't show who started the experiment.`;

function Scene({ step, reduce }: { step: number; reduce: boolean }) {
  const fused = [...DOCS].sort((a, b) => a.fused - b.fused);
  const reranked = [...DOCS].sort((a, b) => (a.keep === b.keep ? a.fused - b.fused : a.keep ? -1 : 1));

  return (
    <LayoutGroup>
      <div className="space-y-5">
        <AlertCard compact={step > 0} />

        <AnimatePresence mode="popLayout" initial={false}>
          {step === 1 && (
            <motion.div key="cols" className="grid gap-5 sm:grid-cols-2" exit={{ opacity: 0 }}>
              <Column title="Dense · meaning" icon={Search} docs={DOCS} by="dense" prefix="d" />
              <Column title="BM25 · keywords" icon={Type} docs={DOCS} by="bm25" prefix="b" />
            </motion.div>
          )}

          {(step === 2 || step === 3) && (
            <motion.div key="fused" className="mx-auto max-w-xl">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                {step === 2 ? "RRF fusion · K = 60" : "MMR re-rank · λ = 0.9 → top-5"}
              </p>
              <ul className="space-y-1.5">
                {(step === 2 ? fused : reranked).map((d, i) => (
                  <DocRow
                    key={d.id}
                    doc={d}
                    rank={i + 1}
                    layoutId={`d-${d.id}`}
                    state={step === 3 ? (d.keep ? "keep" : "drop") : undefined}
                  />
                ))}
              </ul>
              {step === 3 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-3 text-xs text-mist">
                  The look-alike shares symptoms but not the details — it&apos;s pushed out of the evidence set.
                </motion.p>
              )}
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="dx" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4 md:grid-cols-[180px_1fr]">
              <ul className="hidden space-y-1.5 md:block">
                {reranked.filter((d) => d.keep).map((d, i) => (
                  <li key={d.id} className="flex items-center gap-2 rounded-md border border-gold/25 bg-gold/[0.04] px-2 py-1.5 text-[11px] text-paper/85">
                    <span className="font-mono text-gold">[{i + 1}]</span>
                    <span className="truncate">{d.name}</span>
                  </li>
                ))}
              </ul>
              <pre className="min-h-[190px] whitespace-pre-wrap rounded-xl border border-white/10 bg-[#03050a] p-4 font-mono text-[11.5px] leading-relaxed text-paper/90 sm:text-[12px]">
                <Typewriter text={DIAGNOSIS} reduce={reduce} />
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}

export function IncidentExplainer(mode: ExplainerMode) {
  return (
    <ExplainerPlayer
      {...mode}
      title="How Incident-RAG finds a root cause"
      steps={steps}
      render={(step, reduce) => <Scene step={step} reduce={reduce} />}
    />
  );
}
