import { ImageResponse } from "next/og";

export const alt = "WIZNUX — Business Transformation & Operational AI Studio";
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
          background: "#09090B",
          color: "#FFFFFF",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "24px solid #141416",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: "0.28em", fontWeight: 600 }}>
            WIZNUX
          </div>
          <div style={{ display: "flex", fontSize: 18, letterSpacing: "0.16em", color: "#A1A1AA" }}>
            WIZNUX.XYZ
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            maxWidth: 900,
            fontWeight: 600,
          }}
        >
          Paid demand is not your bottleneck.
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #262629",
            paddingTop: 24,
            fontSize: 18,
            letterSpacing: "0.14em",
            color: "#A1A1AA",
          }}
        >
          <span>BUSINESS TRANSFORMATION &amp; OPERATIONAL AI STUDIO</span>
          <span>EGYPT &amp; THE GCC</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
