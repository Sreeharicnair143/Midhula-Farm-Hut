import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Midhula Farm Hut — Beyond the Surface. A World of Aquatic Life.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const coverBuffer = readFileSync(
    join(process.cwd(), "public/brand/og-cover.jpg")
  );
  const coverBase64 = `data:image/jpeg;base64,${coverBuffer.toString("base64")}`;

  const logoBuffer = readFileSync(
    join(process.cwd(), "public/brand/logo.png")
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: "#090D10",
          color: "#F3F5F3",
          fontFamily: "sans-serif",
        }}
      >
        <img
          src={coverBase64}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            inset: 0,
            width: "1200px",
            height: "630px",
            objectFit: "cover",
            opacity: 0.72,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(9,13,16,0.92) 0%, rgba(9,13,16,0.58) 55%, rgba(9,13,16,0.88) 100%)",
          }}
        />

        {/* Brand header */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <img
            src={logoBase64}
            alt=""
            width={68}
            height={68}
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "999px",
              objectFit: "cover",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "0.1em",
              }}
            >
              MIDHULA FARM HUT
            </span>
            <span
              style={{
                fontSize: "14px",
                letterSpacing: "0.22em",
                color: "#48CDD2",
              }}
            >
              THRISSUR · KERALA · INDIA
            </span>
          </div>
        </div>

        {/* Display headline */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
            }}
          >
            BEYOND THE SURFACE.
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#A9D84E",
            }}
          >
            A WORLD OF AQUATIC LIFE.
          </div>
        </div>

        {/* Footer metadata */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(243,245,243,0.18)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#F3F5F3",
          }}
        >
          <span>Guppies · Platies · Veiltail Zebra · Blue Crayfish · Shrimp</span>
          <span style={{ color: "#D52F91", fontWeight: 700 }}>
            @midhula_farm_hut
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
