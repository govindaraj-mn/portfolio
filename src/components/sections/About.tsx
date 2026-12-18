import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { focusAreas, principles, stackMarquee } from "@/content/home";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 sm:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow index="01">About</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="about-title" className="mt-6 font-display text-[2.5rem] leading-[1.04] text-paper text-balance sm:text-5xl lg:text-[3.5rem]">
                Nine years of incidents taught me{" "}
                <em className="text-gold-gradient">what AI should actually do.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="panel mt-10 rounded-2xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">Engineering principles</p>
                <ul className="mt-4 space-y-3">
                  {principles.map((p, i) => (
                    <li key={p} className="flex gap-4 text-[15px] text-paper/90">
                      <span className="font-mono text-xs text-gold">0{i + 1}</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <div className="space-y-6 text-lg leading-relaxed text-mist sm:text-xl">
                <p>
                  I&apos;m Govindaraj (Govind to most people). For over nine years I worked in{" "}
                  <span className="text-paper">production technical support and escalation engineering</span> —
                  investigating customer-impacting incidents, reading logs, tracing root causes under SLA pressure and
                  writing the knowledge-base articles so the next engineer wouldn&apos;t have to start from zero.
                </p>
                <p>
                  Now I build the AI I wanted back then:{" "}
                  <span className="text-paper">
                    assistants that answer from runbooks with citations, classifiers that route tickets, and agents
                    that gather the evidence before anyone opens a dashboard
                  </span>
                  . Each one is measured, and none is allowed to act on production without a person approving it.
                </p>
                <p>
                  Because I&apos;ve seen what breaks, I treat AI systems as software systems: measure what they do,
                  study where they fail, and ship them so they can be deployed, monitored and improved.
                </p>
              </div>
            </Reveal>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2">
              {focusAreas.map((f, i) => (
                <Reveal as="li" key={f.title} delay={0.05 * i} className="bg-ink p-6 transition-colors hover:bg-navy-900">
                  <p className="flex items-center gap-3 text-paper">
                    <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                    {f.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Tooling strip — honest list of tools used across the projects */}
      <div className="mt-24 border-y border-white/[0.06] py-6" aria-label="Tools used across projects">
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.18em] text-fog">
            {[...stackMarquee, ...stackMarquee].map((s, i) => (
              <li key={i} aria-hidden={i >= stackMarquee.length} className="flex items-center gap-12">
                {s}
                <span className="text-gold/50">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
