import Link from "next/link";
import { site } from "@/lib/site";
import { mark } from "@/lib/mark";

/** "Govindaraj M N" → "M N": the initials shown after the first name. */
const initials = site.name.slice(site.shortName.length).trim();

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3 sm:gap-3.5 lg:gap-3 xl:gap-3.5" aria-label={`${site.name} — home`}>
      <span className="relative grid size-11 place-items-center sm:size-[52px] lg:size-10 xl:size-14">
        <svg viewBox={mark.viewBox} className="logo-mark size-11 overflow-visible sm:size-[52px] lg:size-10 xl:size-14" aria-hidden>
          <g fill="none" stroke={mark.paper} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={mark.outer} strokeWidth={mark.outerWidth} />
            <path d={mark.middle} strokeOpacity=".55" />
            <path d={mark.inner} strokeOpacity=".55" />
            <path d={mark.walls} strokeOpacity=".45" />
          </g>
          <path className="logo-mark-path" d={mark.path} pathLength={1} stroke={mark.gold} strokeWidth={mark.pathWidth} strokeLinecap="round" />
          <circle className="logo-mark-core" {...mark.core} fill={mark.gold} />
        </svg>
        <span className="absolute inset-1 rounded-full bg-gold/20 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <span className="leading-none">
        <span className="block whitespace-nowrap font-display text-[1.6rem] tracking-[-0.01em] text-paper sm:text-[1.95rem] lg:text-[1.4rem] xl:text-[2.1rem]">
          {site.shortName}
          {initials && (
            <>
              {" "}
              {/* Right padding: the gradient only paints inside the box, and the italic N leans past it. */}
              <span className="pr-[0.12em] italic text-gold-gradient [word-spacing:0.08em]">{initials}</span>
            </>
          )}
        </span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.24em] text-mist sm:mt-1.5 sm:text-[11.5px] lg:mt-1 lg:text-[9.5px] xl:mt-1.5 xl:text-[12px]">
          {site.role}
        </span>
      </span>
    </Link>
  );
}
