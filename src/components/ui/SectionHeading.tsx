import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  index?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "split";
  id?: string;
  className?: string;
};

export function Eyebrow({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-gold", className)}>
      {index && <span className="text-mist/70">{index}</span>}
      <span aria-hidden className="h-px w-8 bg-gold/50" />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({ eyebrow, index, title, intro, align = "split", id, className }: Props) {
  return (
    <div
      className={cn(
        "grid gap-6",
        align === "split" && "lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16",
        className,
      )}
    >
      <Reveal>
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 id={id} className="mt-5 font-display text-[2.5rem] leading-[1.02] tracking-[-0.01em] text-paper text-balance sm:text-5xl lg:text-[3.6rem]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="max-w-xl text-base leading-relaxed text-mist sm:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
