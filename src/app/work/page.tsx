import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { additionalWork, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in agentic AI, retrieval-augmented generation and production NLP — with architecture, implementation details and evidence from public code.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden pb-12 pt-36 sm:pt-44">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_70%_0%,#122042_0%,#04060c_60%)]" />
        <div aria-hidden className="absolute inset-0 -z-10 grid-lines [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container>
          <Reveal>
            <Eyebrow>Work</Eyebrow>
            <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.0] text-paper text-balance sm:text-7xl">
              Case studies in <em className="text-gold-gradient">applied AI engineering.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist">
              Each project below is a personal project or prototype with public source code — not a client engagement.
              They show how I approach a problem: define it, design a system, build it, measure it and document its limits.
            </p>
          </Reveal>
        </Container>
      </header>

      <Container className="space-y-6 pb-24">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </Container>

      <section aria-labelledby="more-title" className="border-t border-white/[0.07] bg-navy-950 py-24">
        <Container>
          <Eyebrow>Also built</Eyebrow>
          <h2 id="more-title" className="mt-5 font-display text-4xl text-paper sm:text-5xl">Additional projects</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {additionalWork.map((w) => (
              <li key={w.title}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group panel flex h-full flex-col rounded-[20px] p-8 transition-colors duration-500 hover:border-gold/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-3xl text-paper">{w.title}</h3>
                    <ArrowUpRight className="size-5 shrink-0 text-mist transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden />
                  </div>
                  <p className="mt-4 flex-1 leading-relaxed text-mist">{w.body}</p>
                  <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fog">{w.tags.join(" · ")}</p>
                  <span className="sr-only">(opens GitHub in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
