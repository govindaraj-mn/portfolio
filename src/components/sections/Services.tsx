import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { services, starterOffers } from "@/content/home";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          id="services-title"
          index="04"
          eyebrow="Services"
          title={
            <>
              Ways we can <em className="text-gold-gradient">work together.</em>
            </>
          }
          intro="For support, IT operations and other operations-heavy teams — field sales included — at startups, SMEs and mid-sized companies that want AI to take real work off people's plates. Engagements are scoped to what can actually be delivered."
        />
        <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 3) * 0.07}
              className="group panel relative flex flex-col rounded-[20px] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/30"
            >
              <div className="flex items-start justify-between">
                <s.icon className="size-6 text-gold" strokeWidth={1.4} aria-hidden />
                <span className="font-display text-3xl text-white/10 transition-colors group-hover:text-gold/40">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-10 font-display text-[1.75rem] leading-tight text-paper">{s.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mist">{s.body}</p>
              <ul className="mt-7 space-y-2 border-t border-white/[0.07] pt-6">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm text-paper/85">
                    <Check className="size-3.5 text-gold" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <div className="mt-24">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Starter engagements</p>
            <h3 className="mt-4 max-w-2xl font-display text-[2rem] leading-tight text-paper sm:text-[2.5rem]">
              Fixed-scope projects, each built on <em className="text-gold-gradient">work you can inspect.</em>
            </h3>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">
              A defined first project with a clear deliverable. Each starts from a system I have already built and
              measured. The price is fixed and agreed after a short scoping call.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {starterOffers.map((o, i) => (
              <Reveal
                as="li"
                key={o.title}
                delay={i * 0.07}
                className="panel relative flex flex-col rounded-[20px] border-gold/15 p-8"
              >
                <h4 className="font-display text-[1.6rem] leading-tight text-paper">{o.title}</h4>
                <p className="mt-2 text-sm text-gold-soft">{o.forWho}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">{o.body}</p>
                <ul className="mt-6 flex-1 space-y-2">
                  {o.includes.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-sm text-paper/85">
                      <Check className="size-3.5 shrink-0 text-gold" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 space-y-3 border-t border-white/[0.07] pt-6">
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                    <Clock className="size-3.5 text-gold" aria-hidden />
                    {o.timeline}
                  </p>
                  <Link
                    href={o.proof.href}
                    className="group inline-flex items-start gap-1.5 text-sm text-paper transition-colors hover:text-gold-soft"
                  >
                    <span>
                      <span className="text-mist">Built before: </span>
                      {o.proof.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-0.5 size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[20px] border border-gold/20 bg-gradient-to-r from-gold/[0.07] to-transparent p-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-lg text-paper">
            Not sure which fits? Start with a conversation about the problem — the right engagement usually becomes obvious.
          </p>
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
