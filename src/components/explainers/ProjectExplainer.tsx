"use client";

import { CopilotExplainer } from "./CopilotExplainer";
import { IncidentExplainer } from "./IncidentExplainer";
import { TicketExplainer } from "./TicketExplainer";
import type { ExplainerMode } from "./ExplainerPlayer";

const registry: Record<string, (mode: ExplainerMode) => React.ReactElement> = {
  "fmcg-retailer-intelligence": CopilotExplainer,
  "incident-intelligence": IncidentExplainer,
  "support-ticket-intelligence": TicketExplainer,
};

export function hasExplainer(slug: string) {
  return slug in registry;
}

export function ProjectExplainer({ slug, ...mode }: { slug: string } & ExplainerMode) {
  const Explainer = registry[slug];
  return Explainer ? <Explainer {...mode} /> : null;
}
