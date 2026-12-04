import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss an AI project or an AI Forward Deployed Engineer role with Govindaraj M N.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { icon: Github, label: "GitHub", value: "github.com/govindaraj-mn", href: site.links.github },
    site.links.linkedin
      ? { icon: Linkedin, label: "LinkedIn", value: site.links.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: site.links.linkedin }
      : null,
    site.links.email ? { icon: Mail, label: "Email", value: site.links.email, href: `mailto:${site.links.email}` } : null,
  ].filter(Boolean) as { icon: typeof Github; label: string; value: string; href: string }[];

  return (
    <section className="relative isolate overflow-hidden pb-28 pt-36 sm:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_0%,#122042_0%,#04060c_60%)]" />
      <div aria-hidden className="absolute bottom-0 right-0 -z-10 size-[40rem] rounded-full bg-gold/[0.05] blur-[140px]" />
      <Container className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-6 font-display text-5xl leading-[1.0] text-paper text-balance sm:text-6xl lg:text-7xl">
              Let&apos;s talk about the <em className="text-gold-gradient">problem.</em>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-mist">
              Hiring for an AI Forward Deployed Engineer or AI engineering role, or exploring an AI project for your business?
              Share some context and I&apos;ll get back to you.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-5 py-5"
                  >
                    <span className="grid size-11 place-items-center rounded-full border border-white/10 text-gold transition-colors group-hover:border-gold/60">
                      <c.icon className="size-4.5" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">{c.label}</span>
                      <span className="mt-1 block text-paper transition-colors group-hover:text-gold-soft">{c.value}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-mist transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden />
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-5 py-5">
                <span className="grid size-11 place-items-center rounded-full border border-white/10 text-gold">
                  <MapPin className="size-4.5" strokeWidth={1.5} aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">Based in</span>
                  <span className="mt-1 block text-paper">{site.location}</span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">What helps in a first message</p>
              <ul className="mt-4 space-y-2 text-sm text-mist">
                <li>— The workflow or decision you want to improve</li>
                <li>— Where the data lives today</li>
                <li>— What a good outcome would look like</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
