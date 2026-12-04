"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/content/home";
import { ProcessLoop } from "@/components/explainers/ProcessLoop";

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="process" aria-labelledby="process-title" className="relative bg-navy-950 py-28 sm:py-36">
      <Container className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow index="05">How I work</Eyebrow>
            <h2 id="process-title" className="mt-6 font-display text-[2.5rem] leading-[1.04] text-paper text-balance sm:text-5xl lg:text-[3.5rem]">
              From first conversation to a <em className="text-gold-gradient">system that runs.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
              A forward-deployed way of working: close to the people with the problem, accountable for the outcome, and
              honest about what the evidence says at every stage.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ProcessLoop />
          </Reveal>
        </div>

        <ol ref={listRef} className="relative">
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-white/10" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute bottom-6 left-[27px] top-6 w-px origin-top bg-gradient-to-b from-gold via-gold to-gold/0"
          />
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.step} delay={0.04 * i} className="relative grid grid-cols-[56px_1fr] gap-6 pb-14 last:pb-0">
              <span className="relative z-10 grid size-14 place-items-center rounded-full border border-gold/40 bg-ink font-mono text-sm text-gold">
                {s.step}
              </span>
              <div className="pt-2">
                <h3 className="font-display text-4xl text-paper">{s.title}</h3>
                <p className="mt-1 text-paper/80">{s.lead}</p>
                <p className="mt-4 max-w-lg leading-relaxed text-mist">{s.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.outputs.map((o) => (
                    <li key={o} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-mist">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
