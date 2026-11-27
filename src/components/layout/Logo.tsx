import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
      <span className="relative grid size-9 place-items-center rounded-full border border-gold/40 bg-navy-900">
        <svg viewBox="0 0 32 32" className="size-5" aria-hidden>
          <circle cx="16" cy="16" r="3" fill="#c9a96e" />
          <circle cx="16" cy="16" r="9.5" fill="none" stroke="#c9a96e" strokeOpacity=".55" strokeWidth="1" />
          <circle cx="16" cy="6.5" r="1.6" fill="#f3efe6" />
          <circle cx="24.2" cy="20.8" r="1.6" fill="#f3efe6" />
          <circle cx="7.8" cy="20.8" r="1.6" fill="#f3efe6" />
        </svg>
        <span className="absolute inset-0 rounded-full bg-gold/20 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] tracking-tight text-paper">{site.name}</span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.24em] text-mist">Forward Deployed Engineer</span>
      </span>
    </Link>
  );
}
