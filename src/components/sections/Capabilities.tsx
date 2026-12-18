import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { capabilities } from "@/content/home";

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="cap-title" className="relative overflow-hidden bg-navy-950 py-28 sm:py-36">
      <div aria-hidden className="absolute inset-0 grid-lines opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <Container className="relative">
        <SectionHeading
          id="cap-title"
          index="03"
          eyebrow="Capabilities"
          title={
            <>
              Everything an AI system for <em className="text-gold-gradient">operations teams</em> needs.
            </>
          }
          intro="Retrieval, models and agents first — then the APIs, interfaces, evaluation and infrastructure that put them in front of support and IT teams and keep them honest."
        />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal
              as="li"
              key={c.title}
              delay={(i % 4) * 0.06}
              className="group relative flex flex-col bg-navy-950 p-7 transition-colors duration-500 hover:bg-navy-900"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-gold/25 bg-gold/[0.05] text-gold">
                  <c.icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="font-mono text-[11px] text-fog">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-lg font-medium leading-snug text-paper">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{c.body}</p>
              <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fog">{c.tags.join(" · ")}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
