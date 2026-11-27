"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { contactSchema, inquiryTypes } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";

type FieldErrors = Partial<Record<"name" | "email" | "company" | "type" | "message", string>>;
type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

const fieldBase =
  "mt-2 w-full rounded-xl border bg-ink/60 px-4 py-3.5 text-[15px] text-paper placeholder:text-fog/80 outline-none transition-colors focus:border-gold/70 focus:bg-ink";

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const fe = parsed.error.flatten().fieldErrors;
      setErrors(Object.fromEntries(Object.entries(fe).map(([k, v]) => [k, v?.[0]])) as FieldErrors);
      const first = Object.keys(fe)[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; fieldErrors?: Record<string, string[]> };
      if (res.ok && json.ok) {
        setStatus({ state: "sent" });
        form.reset();
        return;
      }
      if (json.fieldErrors) {
        setErrors(Object.fromEntries(Object.entries(json.fieldErrors).map(([k, v]) => [k, v?.[0]])) as FieldErrors);
      }
      setStatus({ state: "error", message: json.message ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "Network error — please check your connection and try again." });
    }
  }

  if (status.state === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-[22px] border border-gold/30 bg-gold/[0.04] p-10 text-center"
      >
        <CheckCircle2 className="size-10 text-gold" strokeWidth={1.4} aria-hidden />
        <h3 className="mt-6 font-display text-4xl text-paper">Message received.</h3>
        <p className="mt-3 max-w-sm text-mist">Thank you — I&apos;ll read it properly and reply to the email you provided.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="mt-8 text-sm text-gold underline-offset-4 hover:underline">
          Send another message
        </button>
      </motion.div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-[#f0a38c]">
        <AlertCircle className="size-3.5" aria-hidden /> {errors[k]}
      </p>
    ) : null;

  const aria = (k: keyof FieldErrors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="panel rounded-[22px] p-6 sm:p-9" aria-describedby="form-note">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm text-paper">Name <span className="text-gold" aria-hidden>*</span></label>
          <input id="name" name="name" autoComplete="name" required className={cn(fieldBase, errors.name ? "border-[#f0a38c]/70" : "border-white/10")} placeholder="Your name" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-paper">Email <span className="text-gold" aria-hidden>*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" required className={cn(fieldBase, errors.email ? "border-[#f0a38c]/70" : "border-white/10")} placeholder="you@company.com" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="company" className="text-sm text-paper">Company <span className="text-fog">(optional)</span></label>
          <input id="company" name="company" autoComplete="organization" className={cn(fieldBase, "border-white/10")} placeholder="Company or team" />
        </div>
        <div>
          <label htmlFor="type" className="text-sm text-paper">What is this about? <span className="text-gold" aria-hidden>*</span></label>
          <select id="type" name="type" required defaultValue="" className={cn(fieldBase, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23c9a96e%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10", errors.type ? "border-[#f0a38c]/70" : "border-white/10")} {...aria("type")}>
            <option value="" disabled>Select a topic</option>
            {inquiryTypes.map((t) => (
              <option key={t} value={t} className="bg-navy-900">{t}</option>
            ))}
          </select>
          {err("type")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm text-paper">The problem you&apos;re trying to solve <span className="text-gold" aria-hidden>*</span></label>
          <textarea id="message" name="message" rows={6} required className={cn(fieldBase, "resize-y", errors.message ? "border-[#f0a38c]/70" : "border-white/10")} placeholder="What's happening today, who it affects, and what a good outcome would look like…" {...aria("message")} />
          {err("message")}
        </div>
        {/* Honeypot */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <AnimatePresence>
        {status.state === "error" && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-6 flex items-start gap-2 rounded-xl border border-[#f0a38c]/30 bg-[#f0a38c]/[0.06] p-4 text-sm text-[#f6c3b4]"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            {status.message}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs text-fog">Your details are used only to reply to this message.</p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-7 text-sm font-medium text-ink transition-colors hover:bg-gold-soft disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send inquiry
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
