"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import NeuralCore from "./NeuralCore";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Client-only wrapper for the hero visual. Handles:
 *  - pointer parallax (desktop) without re-rendering React
 *  - pausing the render loop when the hero is off-screen or the tab is hidden
 *  - prefers-reduced-motion (renders a single still frame)
 *  - a graceful static fallback when WebGL is unavailable
 */
export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(supportsWebGL());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setCompact(window.innerWidth < 768);
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener("change", onMq);

    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    let onScreen = true;
    const update = () => setActive(visible && onScreen);
    const onVis = () => {
      visible = document.visibilityState === "visible";
      update();
    };
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    if (wrap.current) io.observe(wrap.current);

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      {webgl === false ? (
        <div className="absolute inset-0 grid place-items-center">
          <div className="size-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.25),rgba(159,183,224,0.08)_45%,transparent_70%)]" />
        </div>
      ) : webgl ? (
        <Canvas
          camera={{ position: [0, 0, 8], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={reduced ? "demand" : active ? "always" : "never"}
          style={{ background: "transparent" }}
        >
          <NeuralCore pointer={pointer} compact={compact} />
        </Canvas>
      ) : null}
    </div>
  );
}
