import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#070B12",
          color: "#E2E8F0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "28px",
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            <span style={{ color: "#38BDF8" }}>{"{"}</span>
            <span>VM</span>
            <span style={{ color: "#38BDF8" }}>{"}"}</span>
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#34D399",
              fontFamily: "monospace",
            }}
          >
            MCA · VVCE MYSURU · CGPA 8.7
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 800, lineHeight: 1.05 }}>
            Veena M
          </div>
          <div style={{ fontSize: "34px", color: "#38BDF8" }}>
            Software Developer · Full-Stack &amp; AI Security
          </div>
          <div style={{ fontSize: "24px", color: "#9C948A" }}>
            React · Next.js · TypeScript · Java · Spring Boot · Node.js · PostgreSQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "18px",
            color: "#9C948A",
            fontFamily: "monospace",
          }}
        >
          <span>BehaviorOS (-1.8s latency)</span>
          <span>·</span>
          <span>SalonFlow (Java 21)</span>
          <span>·</span>
          <span>RiskGuard (AI Security)</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
