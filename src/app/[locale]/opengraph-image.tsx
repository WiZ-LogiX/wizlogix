import { ImageResponse } from "next/og";

export const alt =
  "WIZNUX Business Solutions | Growth, operations and data for owner-run businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090B",
          color: "#FFFFFF",
          padding: "68px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #262629",
            paddingBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 34,
                height: 34,
                border: "1px solid #52525B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                letterSpacing: 2,
                color: "#FFFFFF",
              }}
            >
              W
            </div>
            <div
              style={{
                fontSize: 22,
                letterSpacing: 7,
                color: "#FFFFFF",
              }}
            >
              WIZNUX
            </div>
          </div>
          <div
            style={{
              fontSize: 17,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#A1A1AA",
            }}
          >
            Business Solutions
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 19,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#A1A1AA",
            }}
          >
            Growth, Operations and Data for Owner-Run Businesses
          </div>
          <div
            style={{
              fontSize: 54,
              lineHeight: 1.06,
              letterSpacing: -1.8,
              maxWidth: 940,
            }}
          >
            Agencies sell clicks. Developers sell code. Neither owns your margin.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262629",
            paddingTop: 26,
            fontSize: 18,
            letterSpacing: 2,
            color: "#A1A1AA",
          }}
        >
          <span>Egypt · GCC · Jordan</span>
          <span>Sustain · Optimize · Grow Revenue</span>
        </div>
      </div>
    ),
    size,
  );
}
