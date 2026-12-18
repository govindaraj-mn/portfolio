import { ImageResponse } from "next/og";
import { mark } from "@/lib/mark";
import { site } from "@/lib/site";

export const alt = "Govindaraj M N — AI Forward Deployed Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 78% 40%, #16264a 0%, #060a14 45%, #04060c 80%)",
          color: "#f3efe6",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="72" height="72" viewBox={mark.viewBox}>
            <g fill="none" stroke={mark.paper} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={mark.outer} strokeWidth={mark.outerWidth} />
              <path d={mark.middle} strokeOpacity=".55" />
              <path d={mark.inner} strokeOpacity=".55" />
              <path d={mark.walls} strokeOpacity=".45" />
            </g>
            <path d={mark.path} stroke={mark.gold} strokeWidth={mark.pathWidth} strokeLinecap="round" />
            <circle cx={mark.core.cx} cy={mark.core.cy} r={mark.core.r} fill={mark.gold} />
          </svg>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#c9a96e", fontFamily: "monospace" }}>
            {`${site.name} · ${site.role}`.toUpperCase()}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1.08, maxWidth: 1000 }}>
          <span>9 years resolving production incidents.</span>
          <span style={{ color: "#c9a96e", fontStyle: "italic" }}>Now I build AI that investigates before you.</span>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a3abbc", fontFamily: "sans-serif" }}>
          RAG · AI agents · Ticket triage · AIOps
        </div>
      </div>
    ),
    size,
  );
}
