import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/content/home";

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
          intro="For SMEs, mid-sized enterprises and startups — retail, FMCG, manufacturing and beyond — exploring where AI can make a measurable difference. Engagements are scoped to what can actually be delivered."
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
