import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Github, Info } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { site } from "@/lib/site";
import { caseSection } from "@/lib/case-sections";
import { EXPLAINER_SLUGS } from "@/lib/explainers";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ButtonLink } from "@/components/ui/Button";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import { BarChart } from "@/components/work/BarChart";
import { ProjectExplainer } from "@/components/explainers/ProjectExplainer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} — Case study`, description: p.summary, type: "article" },
  };
}

function Block({ id, index, label, title, children }: { id: string; index: string; label: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 grid gap-8 border-t border-white/[0.07] py-16 sm:py-20 lg:grid-cols-[260px_1fr] lg:gap-16">
      <Reveal>
        <Eyebrow index={index}>{label}</Eyebrow>
      </Reveal>
      <div className="min-w-0">
        {title && (
          <Reveal>
            <h2 className="mb-8 max-w-3xl font-display text-3xl leading-tight text-paper text-balance sm:text-[2.6rem]">{title}</h2>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    author: { "@type": "Person", name: site.name },
    url: p.links[0]?.href,
  };

  return (
    <article className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <header className="relative isolate overflow-hidden pb-16 pt-36 sm:pt-44">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_80%_0%,#122042_0%,#04060c_60%)]" />
        <div aria-hidden className="absolute inset-0 -z-10 grid-lines [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <span aria-hidden className="pointer-events-none absolute -right-6 top-24 -z-10 font-display text-[16rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(201,169,110,0.18)] sm:text-[24rem]">
          {p.index}
        </span>
        <Container>
          <nav aria-label="Breadcrumb">
            <Link href="/work" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mist transition-colors hover:text-gold">
              <ArrowLeft className="size-3.5" aria-hidden /> All work
            </Link>
          </nav>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Case study {p.index} · {p.category}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.0] text-paper text-balance sm:text-6xl lg:text-[5.4rem]">
            {p.title}
          </h1>
          <p className="mt-3 font-mono text-sm text-fog">{p.codename}</p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{p.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {p.status.map((s, k) => (
              <Tag key={s} tone={k === 0 ? "gold" : "default"}>{s}</Tag>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {p.links.map((l) => (
              <ButtonLink key={l.href} href={l.href} external>
                {l.label}
              </ButtonLink>
            ))}
            <ButtonLink href="/contact" variant="secondary">Discuss something similar</ButtonLink>
          </div>
          <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm text-mist">
            <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <span>
              <span className="text-paper">Project type: </span>
              {p.disclaimer}
            </span>
          </p>
        </Container>
      </header>

      <Container>
        {EXPLAINER_SLUGS.has(p.slug) && (
        <section aria-labelledby="explainer-title" className="border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>In 30 seconds</Eyebrow>
              <h2 id="explainer-title" className="mt-4 font-display text-3xl text-paper sm:text-[2.6rem]">
                See how it works
              </h2>
            </div>
            <p className="max-w-sm text-sm text-mist">Plays automatically. Pause, replay, or click any step to jump to it.</p>
          </div>
          <Reveal>
            <ProjectExplainer slug={p.slug} />
          </Reveal>
        </section>
        )}

        <Block id={caseSection.problem} index="01" label="The problem">
          <Reveal>
            <p className="max-w-3xl font-display text-2xl leading-snug text-paper sm:text-[2rem]">{p.problem}</p>
          </Reveal>
        </Block>

        <Block id={caseSection.why} index="02" label="Why it matters">
          <ul className="grid gap-4 md:grid-cols-3">
            {p.whyItMatters.map((w, k) => (
              <Reveal as="li" key={k} delay={k * 0.06} className="panel rounded-2xl p-6">
                <span className="font-mono text-xs text-gold">0{k + 1}</span>
                <p className="mt-4 leading-relaxed text-paper/90">{w}</p>
              </Reveal>
            ))}
          </ul>
        </Block>

        <Block id={caseSection.solution} index="03" label="Solution">
          <Reveal>
            <p className="mb-10 max-w-3xl text-lg leading-relaxed text-paper/90 sm:text-xl">{p.solution}</p>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2">
            {p.solutionPoints.map((s, k) => (
              <Reveal as="li" key={s.title} delay={(k % 2) * 0.06} className="bg-ink p-6 sm:p-7">
                <h3 className="text-lg font-medium text-paper">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mist">{s.body}</p>
              </Reveal>
            ))}
          </ul>
        </Block>

        <section id={caseSection.architecture} className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <Reveal>
            <Eyebrow index="04">Architecture</Eyebrow>
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <ArchitectureDiagram project={p} />
          </Reveal>
        </section>

        <Block id={caseSection.technology} index="05" label="Technology">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {p.stack.map((g) => (
              <div key={g.group}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">{g.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-sm text-paper/90">
                      {it}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id={caseSection.implementation} index="06" label="Implementation">
          <ol className="space-y-10">
            {p.implementation.map((it, k) => (
              <Reveal as="li" key={it.title} className="grid gap-3 sm:grid-cols-[48px_1fr]">
                <span className="font-display text-3xl text-gold/70">{k + 1}.</span>
                <div>
                  <h3 className="text-xl text-paper">{it.title}</h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-mist">{it.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12">
            <figure className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#03050a]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">{p.sample.title}</span>
                <span className="font-mono text-[10px] uppercase text-fog">{p.sample.language}</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-paper/90 sm:p-6">
                <code>{p.sample.content}</code>
              </pre>
              <figcaption className="border-t border-white/[0.07] px-5 py-3 text-sm text-mist">{p.sample.caption}</figcaption>
            </figure>
          </Reveal>
        </Block>

        <Block id={caseSection.evidence} index="07" label="Evidence" title="What the repository shows.">
          <p className="-mt-4 mb-8 text-mist">{p.evidence.intro}</p>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {p.evidence.metrics.map((m, k) => (
              <Reveal key={m.label} delay={k * 0.06} className="flex flex-col bg-ink p-6">
                <dt className="order-2 mt-3 text-sm text-paper">{m.label}</dt>
                <dd className="order-1 font-display text-5xl text-gold-gradient">{m.value}</dd>
                {m.note && <dd className="order-3 mt-1 text-xs text-fog">{m.note}</dd>}
              </Reveal>
            ))}
          </dl>
          {p.chart && (
            <Reveal className="mt-8">
              <BarChart chart={p.chart} />
            </Reveal>
          )}
        </Block>

        <Block id={caseSection.decisions} index="08" label="Decisions & limits">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">Key decisions</h3>
              <ul className="mt-5 space-y-5">
                {p.decisions.map((d) => (
                  <li key={d.decision} className="border-l border-gold/40 pl-5">
                    <p className="text-paper">{d.decision}</p>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{d.why}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">Known limitations</h3>
              <ul className="mt-5 space-y-5">
                {p.limitations.map((l) => (
                  <li key={l} className="border-l border-white/15 pl-5 text-sm leading-relaxed text-mist">{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </Block>

        <Block id={caseSection.source} index="09" label="Source">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-paper transition-colors hover:text-gold-soft">
                <Github className="size-5" aria-hidden />
                <span className="border-b border-white/20 group-hover:border-gold">{l.href.replace("https://", "")}</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-fog">No public live demo is hosted for this project; it runs locally from the repository.</p>
        </Block>
      </Container>

      {/* Next project */}
      <Link href={`/work/${next.slug}`} className="group block border-t border-white/[0.07] bg-navy-950 transition-colors hover:bg-navy-900">
        <Container className="flex items-center justify-between gap-6 py-16 sm:py-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">Next case study · {next.index}</p>
            <p className="mt-3 font-display text-3xl text-paper sm:text-5xl">{next.title}</p>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </Container>
      </Link>
    </article>
  );
}
