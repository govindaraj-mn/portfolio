import { ImageResponse } from "next/og";

export const alt = "Govind Raj — Forward Deployed Engineer";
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
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#c9a96e", fontFamily: "monospace" }}>
          GOVIND RAJ · FORWARD DEPLOYED ENGINEER
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, maxWidth: 900 }}>
          <span>I turn complex business problems into</span>
          <span style={{ color: "#c9a96e", fontStyle: "italic" }}>intelligent AI solutions.</span>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a3abbc", fontFamily: "sans-serif" }}>
          AI agents · RAG · Enterprise AI applications · MLOps
        </div>
      </div>
    ),
    size,
  );
}
