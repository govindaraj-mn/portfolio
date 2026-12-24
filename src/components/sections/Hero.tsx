"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IncidentExplainer } from "@/components/explainers/IncidentExplainer";
import { site } from "@/lib/site";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="size-[42vmin] rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.18),rgba(159,183,224,0.05)_45%,transparent_70%)]" />
    </div>
  ),
});

/** The last line renders in gold italic. */
const headline = ["9 years resolving", "production incidents.", "Now I build AI that", "investigates before you."];

/** Headline numbers from the case studies; keep in step with src/content/projects.ts. */
const proof = [
  { value: "88.3%", label: "ticket triage accuracy" },
  { value: "0.87", label: "RAG citation rate" },
  { value: "100%", label: "agent safety pass rate" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[72px]"
    >
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_70%_40%,#0f1a33_0%,#060a14_45%,#04060c_80%)]" />
      <div aria-hidden className="absolute inset-0 -z-20 grid-lines [mask-image:radial-gradient(70%_60%_at_65%_45%,black,transparent)]" />
      <div aria-hidden className="absolute right-[-10%] top-[10%] -z-20 size-[55vmax] rounded-full bg-gold/[0.05] blur-[120px]" />

      {/* 3D scene: dimmed behind the copy on mobile; on desktop it frames the explainer panel. */}
      <motion.div
        style={reduce ? undefined : { y: sceneY, opacity: visualOpacity, scale: sceneScale }}
        className="absolute inset-0 -z-10 md:left-[30%] lg:left-[44%]"
      >
        {/* Static dimming lives here: the motion wrapper's inline opacity would override these classes. */}
        <div className="absolute inset-0 opacity-40 md:opacity-70 lg:opacity-90">
          <HeroScene />
        </div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/60 to-transparent lg:via-ink/30" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* Top-aligned on desktop: the explainer's height varies, and centring would make the copy jump. */}
      <Container className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12 lg:py-20 xl:pt-24">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mist"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold/60" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            {site.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="text-gold/50">/</span>}
                {r}
              </span>
            ))}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-8 font-display text-[2.7rem] leading-[1] tracking-[-0.02em] text-paper sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]"
          >
            {headline.map((line, i) => (
              // The mask hides each line for its slide-up. Its bottom padding leaves room for descenders
              // (g, y), and the negative margin keeps the line spacing as it was.
              <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.18em]">
                <motion.span
                  className={
                    i === headline.length - 1
                      ? // The gradient only paints inside the element's box, so pad it to cover the
                        // descenders and the italic overhang on the right.
                        "-mb-[0.14em] -mr-[0.12em] block pb-[0.14em] pr-[0.12em] italic text-gold-gradient"
                      : "block"
                  }
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.2 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-mist sm:text-xl"
          >
            {site.description}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/work">Explore My Work</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Discuss a Project
            </ButtonLink>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            aria-label="Measured results from the case studies"
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fog"
          >
            {proof.map((p) => (
              <li key={p.label}>
                <span className="text-gold">{p.value}</span> {p.label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Real work instead of a decorative visual: the Incident-RAG explainer, desktop only. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={reduce ? undefined : { y: visualY, opacity: visualOpacity }}
          className="hidden lg:block"
        >
          <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">
            <span>From my work</span>
            <Link
              href="/work/incident-intelligence"
              className="group inline-flex items-center gap-1.5 text-mist transition-colors hover:text-gold-soft"
            >
              Read the case study
              <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <IncidentExplainer surface="glass" />
        </motion.div>
      </Container>

      <Container className="pb-8">
        <div className="flex items-end justify-between gap-6 border-t border-white/[0.07] pt-6">
          <dl className="grid flex-1 grid-cols-1 gap-4 font-mono text-[11px] uppercase tracking-[0.16em] sm:grid-cols-3">
            {[
              ["Focus", "AI for support & IT operations"],
              ["Background", "9+ yrs production support"],
              ["Based in", site.location],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-3 sm:block">
                <dt className="text-fog">{k}</dt>
                <dd className="text-paper/90 sm:mt-1.5">{v}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#about"
            className="hidden size-12 shrink-0 place-items-center rounded-full border border-white/15 text-mist transition-colors hover:border-gold hover:text-gold sm:grid"
            aria-label="Scroll to About"
          >
            <ArrowDown className="size-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}
