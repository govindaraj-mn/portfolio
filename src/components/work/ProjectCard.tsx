"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { Tag } from "@/components/ui/Tag";

/** Compact pipeline strip showing the project's architecture stages. */
function MiniPipeline({ project }: { project: Project }) {
  const stages = project.architecture.stages;
  return (
    <div className="relative mt-8" aria-hidden>
      <div className="absolute left-3 right-3 top-[11px] h-px overflow-hidden bg-white/10">
        <span className="absolute inset-y-0 left-0 w-1/3 animate-pulse-line bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
      <ol className="relative flex justify-between">
        {stages.map((s) => {
          const accent = s.nodes.some((n) => n.accent);
          return (
            <li key={s.label} className="flex flex-col items-center gap-3">
              <span
                className={`grid size-[23px] place-items-center rounded-full border bg-ink ${
                  accent ? "border-gold/70" : "border-white/20"
                }`}
              >
                <span className={`size-1.5 rounded-full ${accent ? "bg-gold" : "bg-mist/60"}`} />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-fog">{s.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      className="group relative isolate overflow-hidden rounded-[22px] border border-white/[0.08] bg-navy-950 transition-colors duration-500 hover:border-gold/30"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(201,169,110,0.10), transparent 60%)",
        }}
      />
      <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.42fr_1fr] lg:gap-16 lg:p-12">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="font-display text-[5.5rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(201,169,110,0.55)] sm:text-[7rem]">
              {project.index}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">{project.category}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.status.map((s, i) => (
              <Tag key={s} tone={i === 0 ? "gold" : "default"}>
                {s}
              </Tag>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs text-fog">{project.codename}</p>
          <h3 className="mt-2 font-display text-3xl leading-tight text-paper sm:text-[2.6rem]">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {project.title}
            </Link>
          </h3>
          <p className="mt-5 max-w-2xl leading-relaxed text-mist">{project.summary}</p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-1">
            {project.cardPoints.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] text-paper/85">
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                {p}
              </li>
            ))}
          </ul>
          <MiniPipeline project={project} />
          <div className="mt-10 flex items-center justify-between border-t border-white/[0.07] pt-6">
            <span className="text-sm text-paper">Read the case study</span>
            <span className="grid size-11 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
