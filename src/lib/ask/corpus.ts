/**
 * The Ask assistant's knowledge base, built from the same content the site renders.
 *
 * Each passage holds one idea, carries the page it came from, and is prefixed with
 * its project name so a passage still makes sense when it is retrieved on its own.
 * The assistant can only answer from these passages.
 */
import { additionalWork, projects } from "@/content/projects";
import { capabilities, focusAreas, principles, processSteps, services, starterOffers } from "@/content/home";
import { caseSection } from "@/lib/case-sections";
import { site } from "@/lib/site";

export type Passage = {
  id: string;
  /** Short label shown on the source card. */
  title: string;
  /** Where the passage comes from, e.g. "Incident-RAG · Evidence". */
  source: string;
  href: string;
  text: string;
};

const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(" ");

function projectPassages(): Passage[] {
  return projects.flatMap((p) => {
    const name = `${p.codename} (${p.title})`;
    const at = (section: string) => `/work/${p.slug}#${section}`;
    const src = (label: string) => `${p.codename} · ${label}`;
    const out: Passage[] = [
      {
        id: `${p.slug}:overview`,
        title: p.title,
        source: src("Overview"),
        href: `/work/${p.slug}`,
        text: join(`${name} — ${p.category}.`, p.summary, `Status: ${p.status.join(", ")}.`, p.disclaimer),
      },
      {
        id: `${p.slug}:problem`,
        title: "The problem",
        source: src("Problem"),
        href: at(caseSection.problem),
        text: join(`${name} — the problem it addresses:`, p.problem, "Why it matters:", ...p.whyItMatters),
      },
      {
        id: `${p.slug}:solution`,
        title: "Solution",
        source: src("Solution"),
        href: at(caseSection.solution),
        text: join(`${name} — the solution:`, p.solution),
      },
      ...p.solutionPoints.map((s, i) => ({
        id: `${p.slug}:solution-${i + 1}`,
        title: s.title,
        source: src("Solution"),
        href: at(caseSection.solution),
        text: `${name} — ${s.title}: ${s.body}`,
      })),
      {
        id: `${p.slug}:architecture`,
        title: "Architecture",
        source: src("Architecture"),
        href: at(caseSection.architecture),
        text: join(
          `${name} — architecture:`,
          p.architecture.caption,
          ...p.architecture.stages.map(
            (st) => `${st.label}: ${st.nodes.map((n) => (n.detail ? `${n.title} (${n.detail})` : n.title)).join(", ")}.`,
          ),
        ),
      },
      {
        id: `${p.slug}:technology`,
        title: "Technology",
        source: src("Technology"),
        href: at(caseSection.technology),
        text: join(`${name} — technology stack:`, ...p.stack.map((g) => `${g.group}: ${g.items.join(", ")}.`)),
      },
      ...p.implementation.map((it, i) => ({
        id: `${p.slug}:implementation-${i + 1}`,
        title: it.title,
        source: src("Implementation"),
        href: at(caseSection.implementation),
        text: `${name} — implementation, ${it.title}: ${it.body}`,
      })),
      {
        id: `${p.slug}:evidence`,
        title: "Evidence",
        source: src("Evidence"),
        href: at(caseSection.evidence),
        text: join(
          `${name} — evidence and results.`,
          p.evidence.intro,
          ...p.evidence.metrics.map((m) => `${m.label}: ${m.value}${m.note ? ` (${m.note})` : ""}.`),
          p.chart &&
            `${p.chart.title}: ${p.chart.bars.map((b) => `${b.label} ${b.display}`).join("; ")}. ${p.chart.caption}`,
        ),
      },
      {
        id: `${p.slug}:decisions`,
        title: "Key decisions",
        source: src("Decisions"),
        href: at(caseSection.decisions),
        text: join(`${name} — key decisions:`, ...p.decisions.map((d) => `${d.decision}: ${d.why}`)),
      },
      {
        id: `${p.slug}:limitations`,
        title: "Known limitations",
        source: src("Limitations"),
        href: at(caseSection.decisions),
        text: join(`${name} — known limitations and next steps:`, ...p.limitations),
      },
      {
        id: `${p.slug}:source`,
        title: "Source code",
        source: src("Source"),
        href: at(caseSection.source),
        text: join(
          `${name} — source code:`,
          ...p.links.map((l) => `${l.label}: ${l.href}.`),
          "No public live demo is hosted; it runs locally from the repository.",
        ),
      },
    ];
    return out;
  });
}

function profilePassages(): Passage[] {
  return [
    {
      id: "profile:about",
      title: "About Govindaraj",
      source: "About",
      href: "/#about",
      // Mirrors the About section (src/components/sections/About.tsx); keep the two in step.
      text: join(
        `${site.name} (Govind) is an ${site.role} based in ${site.location}.`,
        "Before moving into AI engineering he spent over 9 years in production technical support and escalation engineering, investigating customer-impacting incidents and doing root-cause analysis. He now builds AI systems for support and IT operations teams, such as ticket triage, cited knowledge assistants and incident investigation agents.",
        "In that work he investigated customer-impacting incidents, read logs, traced root causes under SLA pressure and wrote knowledge-base articles. Now he builds the AI he wanted back then: assistants that answer from runbooks with citations, classifiers that route tickets, and agents that gather evidence before anyone opens a dashboard. Each is measured, and none acts on production without a person approving it.",
        "Because he has seen what breaks, he treats AI systems as software systems: measuring what they do, studying where they fail, and shipping them so they can be deployed, monitored and improved.",
        "All case studies on this site are personal projects or prototypes with public code, not client engagements.",
      ),
    },
    {
      id: "profile:principles",
      title: "Engineering principles",
      source: "About",
      href: "/#about",
      text: `${site.name}'s engineering principles: ${principles.join("; ")}.`,
    },
    {
      id: "profile:focus",
      title: "Focus areas",
      source: "About",
      href: "/#about",
      text: join(`${site.name}'s focus areas:`, ...focusAreas.map((f) => `${f.title} — ${f.body}`)),
    },
    ...capabilities.map((c, i) => ({
      id: `capability:${i + 1}`,
      title: c.title,
      source: "Capabilities",
      href: "/#capabilities",
      text: `Capability — ${c.title}: ${c.body} Tools: ${c.tags.join(", ")}.`,
    })),
    ...services.map((s, i) => ({
      id: `service:${i + 1}`,
      title: s.title,
      source: "Services",
      href: "/#services",
      text: `Service offered — ${s.title}: ${s.body} Deliverables: ${s.deliverables.join(", ")}.`,
    })),
    ...starterOffers.map((o, i) => ({
      id: `offer:${i + 1}`,
      title: o.title,
      source: "Services",
      href: "/#services",
      text: `Fixed-scope starter engagement — ${o.title}. ${o.forWho} ${o.body} Includes: ${o.includes.join(", ")}. ${o.timeline}; price fixed after a scoping call. Built on: ${o.proof.label}.`,
    })),
    {
      id: "profile:process",
      title: "How he works",
      source: "Process",
      href: "/#process",
      text: join(
        `How ${site.name} works, in five stages:`,
        ...processSteps.map((p) => `${p.title} (${p.lead}) ${p.body} Outputs: ${p.outputs.join(", ")}.`),
      ),
    },
    ...additionalWork.map((w, i) => ({
      id: `additional:${i + 1}`,
      title: w.title,
      source: "Additional work",
      href: "/work",
      text: `Additional project — ${w.title}: ${w.body} Tools: ${w.tags.join(", ")}. Repository: ${w.href}.`,
    })),
    {
      id: "profile:contact",
      title: "Contact",
      source: "Contact",
      href: "/contact",
      text: join(
        `To contact ${site.name} about an ${site.role} role or an AI project, use the contact page.`,
        `GitHub: ${site.links.github}.`,
        site.links.linkedin && `LinkedIn: ${site.links.linkedin}.`,
        `Location: ${site.location}.`,
      ),
    },
  ];
}

export const passages: Passage[] = [...profilePassages(), ...projectPassages()];

export const passageById = new Map(passages.map((p) => [p.id, p]));

/** Stable fingerprint of a passage's text, so stale embeddings can be detected. */
export function fingerprint(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}
