"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/**
 * The 3D neural scene as a dim, non-interactive backdrop for server-rendered sections.
 * HeroScene pauses its render loop while off-screen, so a second instance on the page
 * only costs frames while it is visible.
 */
export function SceneBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      <HeroScene />
    </div>
  );
}
