import { cn } from "@/lib/cn";

export function Tag({ children, tone = "default", className }: { children: React.ReactNode; tone?: "default" | "gold"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em]",
        tone === "gold" ? "border-gold/35 bg-gold/[0.06] text-gold-soft" : "border-white/10 bg-white/[0.02] text-mist",
        className,
      )}
    >
      {children}
    </span>
  );
}
