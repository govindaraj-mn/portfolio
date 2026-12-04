import { ArrowUpRight } from "lucide-react";
import type { AskResult } from "@/lib/ask/client";
import { cn } from "@/lib/cn";

/** Passage text without its "Project — label:" retrieval prefix, for source previews. */
export function preview(text: string) {
  const body = text.replace(/^[^—]*—\s*/, "").replace(/^[^:.]{0,70}:\s*/, "");
  return body.charAt(0).toUpperCase() + body.slice(1);
}

/** Answer text with "[2]" markers turned into links to the matching source. */
export function Cited({ text, idBase }: { text: string; idBase: string }) {
  return (
    <>
      {text.split(/(\[\d+\])/g).map((part, i) => {
        const m = part.match(/^\[(\d+)\]$/);
        if (!m) return <span key={i}>{part}</span>;
        return (
          <a
            key={i}
            href={`#${idBase}-${m[1]}`}
            className="mx-0.5 inline-grid min-w-5 place-items-center rounded-md border border-gold/40 bg-gold/10 px-1 align-[2px] font-mono text-[10.5px] text-gold no-underline transition-colors hover:bg-gold hover:text-ink"
            aria-label={`Source ${m[1]}`}
          >
            {m[1]}
          </a>
        );
      })}
    </>
  );
}

export function Sources({ result, idBase, compact = false }: { result: AskResult; idBase: string; compact?: boolean }) {
  if (result.sources.length === 0) return null;
  return (
    <ol className={cn("grid gap-3", !compact && "md:grid-cols-2")}>
      {result.sources.map((s, i) => (
        <li key={s.passage.id} id={`${idBase}-${i + 1}`} className="scroll-mt-28">
          <a
            href={s.passage.href}
            className={cn(
              "group flex h-full gap-3 rounded-xl border border-white/[0.08] bg-white/[0.015] transition-colors hover:border-gold/40 hover:bg-white/[0.03]",
              compact ? "p-3" : "gap-4 p-4",
            )}
          >
            <span className="font-mono text-xs text-gold">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-3">
                <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog">{s.passage.source}</span>
                <ArrowUpRight className="size-3.5 shrink-0 text-fog transition-colors group-hover:text-gold" aria-hidden />
              </span>
              <span className={cn("mt-1 block text-paper", compact ? "text-sm" : "text-[15px]")}>{s.passage.title}</span>
              {!compact && (
                <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-mist">{preview(s.passage.text)}</span>
              )}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function RetrievalNote({ result }: { result: AskResult }) {
  return (
    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fog">
      {result.retrieval === "hybrid" ? "Hybrid retrieval · BM25 + MiniLM in your browser · RRF" : "Keyword retrieval · BM25"}
      {result.model ? ` · Answer by ${result.model}` : " · No AI answer"}
    </p>
  );
}
