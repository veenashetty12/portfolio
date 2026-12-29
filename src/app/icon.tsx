import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070B12",
          borderRadius: "14px",
          border: "2px solid #38BDF8",
          color: "#E2E8F0",
          fontSize: "24px",
          fontWeight: 700,
          fontFamily: "monospace",
        }}
      >
        <span style={{ color: "#38BDF8" }}>{"{"}</span>
        <span>VM</span>
        <span style={{ color: "#38BDF8" }}>{"}"}</span>
      </div>
    ),
    { ...size }
  );
}
