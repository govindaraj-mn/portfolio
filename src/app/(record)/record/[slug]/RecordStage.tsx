"use client";

import { useEffect, useState } from "react";
import { ProjectExplainer } from "@/components/explainers/ProjectExplainer";

declare global {
  interface Window {
    __startExplainer?: () => void;
    __explainerDone?: boolean;
  }
}

/** Waits for the recorder to call window.__startExplainer(), then plays the explainer once. */
export function RecordStage({ slug }: { slug: string }) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    window.__explainerDone = false;
    window.__startExplainer = () => setStarted(true);
    return () => {
      delete window.__startExplainer;
    };
  }, []);

  return (
    <div className="grid min-h-screen place-items-center bg-navy-950 px-10 py-8">
      <div className="w-full max-w-[1120px]">
        {started && (
          <ProjectExplainer
            slug={slug}
            variant="video"
            onComplete={() => {
              window.__explainerDone = true;
            }}
          />
        )}
      </div>
    </div>
  );
}
