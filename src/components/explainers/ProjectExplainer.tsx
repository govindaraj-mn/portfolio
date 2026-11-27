"use client";

import { CopilotExplainer } from "./CopilotExplainer";
import { IncidentExplainer } from "./IncidentExplainer";
import { TicketExplainer } from "./TicketExplainer";

const registry: Record<string, () => React.ReactElement> = {
  "fmcg-retailer-intelligence": CopilotExplainer,
  "incident-intelligence": IncidentExplainer,
  "support-ticket-intelligence": TicketExplainer,
};

export function hasExplainer(slug: string) {
  return slug in registry;
}

export function ProjectExplainer({ slug }: { slug: string }) {
  const Explainer = registry[slug];
  return Explainer ? <Explainer /> : null;
}
