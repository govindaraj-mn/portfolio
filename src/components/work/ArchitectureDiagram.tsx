import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

function Connector() {
  return (
    <div aria-hidden className="relative flex shrink-0 items-center justify-center py-2 lg:w-10 lg:py-0">
      {/* vertical on mobile, horizontal on desktop */}
      <span className="relative block h-8 w-px overflow-hidden bg-gold/30 lg:h-px lg:w-full">
        <span className="absolute inset-0 animate-pulse-line bg-gradient-to-b from-transparent via-gold to-transparent lg:bg-gradient-to-r" />
      </span>
      <svg viewBox="0 0 8 8" className="absolute bottom-0 size-2 rotate-90 text-gold/70 lg:bottom-auto lg:right-0 lg:rotate-0">
        <path d="M0 0 L8 4 L0 8 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

export function ArchitectureDiagram({ project }: { project: Project }) {
  const { stages, caption } = project.architecture;
  return (
    <figure className="relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-navy-950">
      <div aria-hidden className="absolute inset-0 grid-lines opacity-70" />
      <div className="relative flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">System architecture</span>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-gold/70" />
        </span>
      </div>
      <div className="relative flex flex-col p-5 sm:p-8 lg:flex-row lg:items-stretch">
        {stages.map((stage, i) => (
          <div key={stage.label} className="contents">
            {i > 0 && <Connector />}
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="mb-3 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-gold">
                <span className="text-fog">{String(i + 1).padStart(2, "0")}</span>
                {stage.label}
              </p>
              <ul className="flex flex-1 flex-col justify-center gap-2.5">
                {stage.nodes.map((n) => (
                  <li
                    key={n.title}
                    className={cn(
                      "rounded-xl border px-3.5 py-3 backdrop-blur-sm transition-colors",
                      n.accent
                        ? "border-gold/40 bg-gold/[0.07] shadow-[0_0_30px_-12px_rgba(201,169,110,0.6)]"
                        : "border-white/10 bg-ink/70 hover:border-white/20",
                    )}
                  >
                    <p className={cn("text-[13.5px] font-medium leading-snug", n.accent ? "text-gold-soft" : "text-paper")}>
                      {n.title}
                    </p>
                    {n.detail && <p className="mt-1 text-xs leading-snug text-mist">{n.detail}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="relative border-t border-white/[0.07] px-6 py-4 text-sm text-mist">
        <span className="mr-2 inline-block size-2 rounded-sm border border-gold/50 bg-gold/20 align-middle" aria-hidden />
        <span className="sr-only">Highlighted components are the core of the design. </span>
        {caption}
      </figcaption>
    </figure>
  );
}
