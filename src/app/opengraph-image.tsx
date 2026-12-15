import { ImageResponse } from "next/og";
import { bio, siteMeta } from "@/content/bio";

export const alt = siteMeta.description;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Link preview: the light theme's graph paper and the hero's name.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#FAFAF9",
          backgroundImage:
            "linear-gradient(to right, #DCE4EC 1px, transparent 1px), linear-gradient(to bottom, #DCE4EC 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "80px 72px 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 600,
              color: "#1C1E21",
              letterSpacing: -3,
            }}
          >
            {bio.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              maxWidth: 900,
              fontSize: 36,
              lineHeight: 1.35,
              color: "#1C1E21",
            }}
          >
            {bio.role}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
