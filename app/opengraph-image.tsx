import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const runtime = "edge";
export const alt = "Neha Bera — ASP.NET Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "#0b0d12",
          color: "#eef0f4",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 18,
            background: "#059669",
            color: "#fff",
            fontSize: 28,
            fontWeight: 700,
            marginBottom: 40,
          }}
        >
          NB
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, display: "flex" }}>{siteConfig.name}</div>
        <div style={{ fontSize: 32, color: "#9aa3b2", marginTop: 16, display: "flex" }}>
          {siteConfig.role}
        </div>
        <div style={{ fontSize: 24, color: "#059669", marginTop: 32, display: "flex" }}>
          {siteConfig.location}
        </div>
      </div>
    ),
    { ...size }
  );
}
