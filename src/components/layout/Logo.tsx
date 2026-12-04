import Link from "next/link";
import { site } from "@/lib/site";
import { mark } from "@/lib/mark";

/** "Govindaraj M N" → ["M", "N"]: the initials shown after the first name. */
const initials = site.name.slice(site.shortName.length).trim().split(/\s+/).filter(Boolean);

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <span className="relative grid size-10 place-items-center">
        <svg viewBox={mark.viewBox} className="logo-mark size-10 overflow-visible" aria-hidden>
          <g fill="none" stroke={mark.paper} strokeWidth="1.5" strokeLinecap="round">
            <path d={mark.outer} strokeOpacity=".9" />
            <path d={mark.middle} strokeOpacity=".55" />
            <path d={mark.inner} strokeOpacity=".55" />
            <path d={mark.walls} strokeOpacity=".45" />
          </g>
          <path className="logo-mark-path" d={mark.path} pathLength={1} stroke={mark.gold} strokeWidth="2" strokeLinecap="round" />
          <circle className="logo-mark-core" {...mark.core} fill={mark.gold} />
        </svg>
        <span className="absolute inset-1 rounded-full bg-gold/20 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <span className="leading-none">
        <span className="flex items-baseline gap-[0.3em] font-display text-[1.4rem] tracking-[-0.01em] text-paper">
          <span>{site.shortName}</span>
          {initials.length > 0 && (
            <span className="flex gap-[0.18em] italic text-gold-gradient" aria-hidden>
              {initials.map((letter, i) => (
                <span key={i}>{letter}</span>
              ))}
            </span>
          )}
          <span className="sr-only">{site.name.slice(site.shortName.length)}</span>
        </span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.24em] text-mist">{site.role}</span>
      </span>
    </Link>
  );
}
