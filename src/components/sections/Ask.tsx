"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LoaderCircle, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Cited, RetrievalNote, Sources } from "@/components/ask/AskParts";
import { fallbackMessage, PRIVACY_NOTE, runAsk, SUGGESTIONS, type AskResult } from "@/lib/ask/client";
import { prewarm } from "@/lib/ask/browser-embed";
import { cn } from "@/lib/cn";

export function Ask() {
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState<null | "search" | "answer">(null);
  const [result, setResult] = useState<AskResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const idBase = useId().replace(/:/g, "");

  // Start downloading the embedding model when the section comes near the screen,
  // so it is usually ready by the time someone asks.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          prewarm();
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  async function ask(q: string) {
    const trimmed = q.trim();
    if (trimmed.length < 3) {
      setError("Type a question first.");
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setQuestion(trimmed);
    setResult(await runAsk(trimmed, setBusy));
    setBusy(null);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(question);
  }

  return (
    <section ref={sectionRef} id="ask" aria-labelledby="ask-title" className="relative scroll-mt-20 py-28 sm:py-36">
      <Container>
        <SectionHeading
          id="ask-title"
          eyebrow="Ask my portfolio"
          title={
            <>
              Ask about my work.{" "}
              <em className="text-gold-gradient">Every answer cites its source.</em>
            </>
          }
          intro="A small retrieval-augmented assistant over this site. It answers only from the case studies and profile here, links to the evidence, and says so when the portfolio doesn't cover something."
        />

        <Reveal className="mt-14">
          <div className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-navy-950" onMouseEnter={prewarm}>
            <form onSubmit={onSubmit} className="border-b border-white/[0.07] p-4 sm:p-6">
              <label htmlFor={`${idBase}-q`} className="sr-only">
                Your question
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div
                  className={cn(
                    "flex flex-1 items-center gap-3 rounded-xl border bg-white/[0.02] px-4 transition-colors focus-within:border-gold/60",
                    error ? "border-red-400/60" : "border-white/10",
                  )}
                >
                  <Search className="size-4 shrink-0 text-fog" aria-hidden />
                  <input
                    id={`${idBase}-q`}
                    ref={inputRef}
                    value={question}
                    onChange={(e) => {
                      setQuestion(e.target.value);
                      if (error) setError(null);
                    }}
                    onFocus={prewarm}
                    maxLength={300}
                    placeholder="What has he built with agents?"
                    autoComplete="off"
                    aria-invalid={!!error}
                    aria-describedby={`${idBase}-note${error ? ` ${idBase}-err` : ""}`}
                    className="h-12 w-full bg-transparent text-[15px] text-paper outline-none placeholder:text-fog"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!!busy}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-paper px-6 text-sm font-medium text-ink transition-colors hover:bg-gold disabled:opacity-70"
                >
                  {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
                  {busy === "search" ? "Searching" : busy === "answer" ? "Writing" : "Ask"}
                </button>
              </div>
              {error && (
                <p id={`${idBase}-err`} className="mt-2 text-sm text-red-300">
                  {error}
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={!!busy}
                    onMouseEnter={prewarm}
                    onClick={() => void ask(s)}
                    className="rounded-full border border-white/10 px-3.5 py-1.5 text-[13px] text-mist transition-colors hover:border-gold/50 hover:text-paper disabled:opacity-60"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p id={`${idBase}-note`} className="mt-4 text-xs leading-relaxed text-fog">
                {PRIVACY_NOTE}
              </p>
            </form>

            <div aria-live="polite" className="min-h-[220px] p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {busy ? (
                  <motion.p
                    key="busy"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 py-16 font-mono text-[11px] uppercase tracking-[0.2em] text-mist"
                  >
                    <span className="size-1.5 animate-pulse rounded-full bg-gold" aria-hidden />
                    {busy === "search" ? "Retrieving evidence" : "Writing a cited answer"}
                  </motion.p>
                ) : result ? (
                  <motion.div key={result.question} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">You asked</p>
                    <p className="mt-1 text-paper">{result.question}</p>
                    {result.answer ? (
                      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-paper/90">
                        <Cited text={result.answer} idBase={idBase} />
                      </p>
                    ) : (
                      <p className="mt-6 max-w-3xl text-mist">{fallbackMessage(result)}</p>
                    )}
                    <div className="mt-8">
                      <Sources result={result} idBase={idBase} />
                    </div>
                    <div className="mt-6">
                      <RetrievalNote result={result} />
                    </div>
                  </motion.div>
                ) : (
                  <motion.p
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-16 text-center text-sm text-fog"
                  >
                    Ask a question, or pick one above. Answers come with numbered sources you can open.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
