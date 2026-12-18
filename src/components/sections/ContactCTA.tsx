import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SceneBackdrop } from "@/components/three/SceneBackdrop";
import { site } from "@/lib/site";

export function ContactCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden py-32 sm:py-44">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_50%_100%,rgba(201,169,110,0.16),transparent_70%)]" />
      {/* The hero's neural scene returns, dimmed and masked so the headline stays readable. */}
      <SceneBackdrop className="pointer-events-none absolute inset-0 -z-10 opacity-35 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      {/* concentric rings */}
      <div aria-hidden className="absolute left-1/2 top-full -z-10 -translate-x-1/2 -translate-y-1/2">
        {[1, 2, 3, 4].map((r) => (
          <span
            key={r}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
            style={{ width: `${r * 26}rem`, height: `${r * 26}rem` }}
          />
        ))}
      </div>
      <Container className="text-center">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">06 — Contact</p>
          <h2 id="cta-title" className="mx-auto mt-6 max-w-4xl font-display text-5xl leading-[1.02] text-paper text-balance sm:text-6xl lg:text-[5.2rem]">
            Too many tickets? Too many incidents?{" "}
            <em className="text-gold-gradient">Let&apos;s look at them together.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mist">
            Whether you&apos;re hiring an AI Forward Deployed Engineer or want a first AI project for your support or
            operations team, tell me about the problem.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
            <ButtonLink href={site.links.github} external variant="secondary">
              View GitHub
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
