import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecordStage } from "./RecordStage";

/** Slugs with an explainer (keep in sync with the registry in ProjectExplainer.tsx). */
const RECORDABLE = new Set(["fmcg-retailer-intelligence", "incident-intelligence", "support-ticket-intelligence"]);

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Dev-only page used by scripts/record-explainers.mjs to capture an explainer as video.
 * Not available in production builds.
 */
export default async function RecordPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (process.env.NODE_ENV === "production" || !RECORDABLE.has(slug)) notFound();
  return <RecordStage slug={slug} />;
}
