"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, LoaderCircle, X } from "lucide-react";
import { Cited, RetrievalNote, Sources } from "./AskParts";
import { fallbackMessage, PRIVACY_NOTE, runAsk, SUGGESTIONS, type AskResult } from "@/lib/ask/client";
import { prewarm } from "@/lib/ask/browser-embed";
import { mark } from "@/lib/mark";

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox={mark.viewBox} className={className} aria-hidden>
      <g fill="none" stroke={mark.paper} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d={mark.outer} strokeWidth="3.2" />
        <path d={mark.middle} strokeOpacity=".55" />
      </g>
      <path d={mark.path} stroke={mark.gold} strokeWidth="2.6" strokeLinecap="round" />
      <circle {...mark.core} r={3.2} fill={mark.gold} />
    </svg>
  );
}

/** Floating "Ask" chat on every page, using the same assistant as the home page section. */
export function AskWidget() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [question, setQuestion] = useState("");
  const [thread, setThread] = useState<AskResult[]>([]);
  const [pending, setPending] = useState<{ question: string; stage: "search" | "answer" } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const idBase = useId().replace(/:/g, "");

  // On the home page, step aside while the full Ask section is on screen.
  useEffect(() => {
    setHidden(false);
    const section = document.getElementById("ask");
    if (!section) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.15 });
    io.observe(section);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [thread.length, pending]);

  // The launcher is unmounted while the panel is open, so hand focus back once it renders again.
  const [returnFocus, setReturnFocus] = useState(false);
  useEffect(() => {
    if (!open && returnFocus) {
      launcherRef.current?.focus();
      setReturnFocus(false);
    }
  }, [open, returnFocus]);

  function close() {
    setOpen(false);
    setReturnFocus(true);
  }

  async function ask(q: string) {
    const trimmed = q.trim();
    if (pending) return;
    if (trimmed.length < 3) {
      setError("Type a question first.");
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setQuestion("");
    setPending({ question: trimmed, stage: "search" });
    const result = await runAsk(trimmed, (stage) => setPending({ question: trimmed, stage }));
    setThread((t) => [...t, result]);
    setPending(null);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(question);
  }

  const showLauncher = !open && !hidden;

  return (
    <>
      <AnimatePresence>
        {showLauncher && (
          <motion.button
            ref={launcherRef}
            key="launcher"
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(true)}
            onMouseEnter={prewarm}
            onFocus={prewarm}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-gold/40 bg-navy-900/90 py-2 pl-2 pr-4 text-sm text-paper shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors hover:border-gold hover:bg-navy-800 sm:bottom-7 sm:right-7"
          >
            <span className="grid size-9 place-items-center rounded-full bg-navy-950">
              <Mark className="size-7" />
            </span>
            <span>
              Ask about my work
              <span className="sr-only"> — opens the portfolio assistant</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby={`${idBase}-title`}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-3 z-50 flex max-h-[min(640px,calc(100dvh-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-[22px] border border-white/[0.1] bg-navy-950/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:inset-x-auto sm:bottom-7 sm:right-7 sm:w-[420px]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
              <Mark className="size-8" />
              <div className="min-w-0 flex-1">
                <p id={`${idBase}-title`} className="font-display text-lg leading-tight text-paper">
                  Ask about my work
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Answers cite this portfolio</p>
              </div>
              <button
                type="button"
                onClick={close}
                className="grid size-9 place-items-center rounded-full text-mist transition-colors hover:bg-white/5 hover:text-paper"
                aria-label="Close assistant"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* Thread */}
            <div aria-live="polite" className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-5">
              {thread.length === 0 && !pending && (
                <div>
                  <p className="text-[15px] leading-relaxed text-mist">
                    Hi — I answer questions about Govindaraj&apos;s projects and skills, using only what&apos;s on this site,
                    with links to the evidence.
                  </p>
                  <div className="mt-4 flex flex-col items-start gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void ask(s)}
                        className="rounded-full border border-white/10 px-3.5 py-1.5 text-left text-[13px] text-mist transition-colors hover:border-gold/50 hover:text-paper"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {thread.map((r, i) => {
                const base = `${idBase}-m${i}`;
                return (
                  <div key={i} className="space-y-3">
                    <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-paper/[0.08] px-3.5 py-2 text-[14px] text-paper">
                      {r.question}
                    </p>
                    {r.answer ? (
                      <p className="text-[15px] leading-relaxed text-paper/90">
                        <Cited text={r.answer} idBase={base} />
                      </p>
                    ) : (
                      <p className="text-[14px] leading-relaxed text-mist">{fallbackMessage(r)}</p>
                    )}
                    <Sources result={r} idBase={base} compact />
                    <RetrievalNote result={r} />
                  </div>
                );
              })}

              {pending && (
                <div className="space-y-3">
                  <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-paper/[0.08] px-3.5 py-2 text-[14px] text-paper">
                    {pending.question}
                  </p>
                  <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-mist">
                    <span className="size-1.5 animate-pulse rounded-full bg-gold" aria-hidden />
                    {pending.stage === "search" ? "Retrieving evidence" : "Writing a cited answer"}
                  </p>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form onSubmit={onSubmit} className="border-t border-white/[0.07] p-3">
              <label htmlFor={`${idBase}-q`} className="sr-only">
                Your question
              </label>
              <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-1.5 pl-3.5 transition-colors focus-within:border-gold/60">
                <textarea
                  id={`${idBase}-q`}
                  ref={inputRef}
                  rows={1}
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    if (error) setError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void ask(question);
                    }
                  }}
                  maxLength={300}
                  placeholder="Ask a question…"
                  aria-invalid={!!error}
                  aria-describedby={`${idBase}-note${error ? ` ${idBase}-err` : ""}`}
                  className="max-h-28 min-h-9 flex-1 resize-none bg-transparent py-2 text-[15px] text-paper outline-none placeholder:text-fog"
                />
                <button
                  type="submit"
                  disabled={!!pending}
                  className="grid size-9 shrink-0 place-items-center rounded-xl bg-paper text-ink transition-colors hover:bg-gold disabled:opacity-60"
                  aria-label="Send question"
                >
                  {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <ArrowUp className="size-4" aria-hidden />}
                </button>
              </div>
              {error && (
                <p id={`${idBase}-err`} className="mt-1.5 px-1 text-xs text-red-300">
                  {error}
                </p>
              )}
              <p id={`${idBase}-note`} className="mt-2 px-1 text-[11px] leading-snug text-fog">
                {PRIVACY_NOTE}
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
