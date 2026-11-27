import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  const channels = [
    { label: "GitHub", href: site.links.github },
    site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin },
    site.links.email && { label: "Email", href: `mailto:${site.links.email}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="relative border-t border-white/[0.06] bg-navy-950">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
            Practical AI systems, intelligent agents and enterprise applications — from problem discovery to production.
            Based in {site.location}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mist transition-colors hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">Connect</p>
          <ul className="mt-5 space-y-3 text-sm">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1.5 text-mist transition-colors hover:text-gold-soft"
                >
                  {c.label}
                  <ArrowUpRight aria-hidden className="size-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
            <li>
              <Link href="/contact" className="text-mist transition-colors hover:text-gold-soft">
                Project inquiry form
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-white/[0.06] py-6 text-xs text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="font-mono uppercase tracking-[0.16em]">Built with Next.js · Three.js</p>
      </Container>
    </footer>
  );
}
