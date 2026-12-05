import Link from "next/link";
import { site } from "@/lib/site";
import { mark } from "@/lib/mark";

/** "Govindaraj M N" → "M N": the initials shown after the first name. */
const initials = site.name.slice(site.shortName.length).trim();

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3 sm:gap-3.5 lg:gap-3 xl:gap-3.5" aria-label={`${site.name} — home`}>
      <span className="relative grid size-10 place-items-center sm:size-12 lg:size-10 xl:size-12">
        <svg viewBox={mark.viewBox} className="logo-mark size-10 overflow-visible sm:size-12 lg:size-10 xl:size-12" aria-hidden>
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
        <span className="block whitespace-nowrap font-display text-[1.45rem] tracking-[-0.01em] text-paper sm:text-[1.75rem] lg:text-[1.4rem] xl:text-[1.75rem]">
          {site.shortName}
          {initials && (
            <>
              {" "}
              <span className="italic text-gold-gradient [word-spacing:0.08em]">{initials}</span>
            </>
          )}
        </span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.24em] text-mist sm:mt-1.5 sm:text-[11px] lg:mt-1 lg:text-[9.5px] xl:mt-1.5 xl:text-[11px]">
          {site.role}
        </span>
      </span>
    </Link>
  );
}
