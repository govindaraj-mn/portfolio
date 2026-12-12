import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXPLAINER_SLUGS } from "@/lib/explainers";
import { getProject } from "@/content/projects";
import { site } from "@/lib/site";
import { RecordStage } from "./RecordStage";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Dev-only page used by scripts/record-explainers.mjs to capture an explainer as video:
 * title card → explainer (plays once) → closing card. Not available in production builds.
 */
export default async function RecordPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (process.env.NODE_ENV === "production" || !EXPLAINER_SLUGS.has(slug) || !project) notFound();

  const repo = project.links.find((l) => l.href.includes("github.com"))?.href.replace(/^https?:\/\//, "") ?? null;

  return (
    <RecordStage
      slug={slug}
      card={{
        index: project.index,
        title: project.title,
        codename: project.codename,
        category: project.category,
        status: project.status.join(" · "),
        name: site.name,
        role: site.role,
        github: site.links.github.replace(/^https?:\/\//, ""),
        repo,
      }}
    />
  );
}
