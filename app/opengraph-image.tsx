import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Rodelo Escueta: I ship AI into real operations, not demos.";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0a0b0d", color: "#e8eaed", backgroundImage: "linear-gradient(#1c2027 1px, transparent 1px), linear-gradient(90deg, #1c2027 1px, transparent 1px)", backgroundSize: "64px 64px" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#8b929c" }}>rodelo.dev</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            <span>I ship AI into&nbsp;</span><span style={{ color: "#3ddc84" }}>real operations</span><span>, not demos.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 28, color: "#8b929c" }}>IRIS · 30k+ subscribers, 6 AI agents   |   Limitless OS · MCP connector</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#5a616b" }}>Rodelo Escueta · Principal Systems Architect</div>
      </div>
    ),
    size,
  );
}
