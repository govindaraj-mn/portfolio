import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXPLAINER_SLUGS } from "@/lib/explainers";
import { RecordStage } from "./RecordStage";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Dev-only page used by scripts/record-explainers.mjs to capture an explainer as video.
 * Not available in production builds.
 */
export default async function RecordPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (process.env.NODE_ENV === "production" || !EXPLAINER_SLUGS.has(slug)) notFound();
  return <RecordStage slug={slug} />;
}
