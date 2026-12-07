import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080B12",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.16), transparent 45%), radial-gradient(circle at 85% 80%, rgba(139, 92, 246, 0.16), transparent 45%)",
          padding: "64px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "20px",
            color: "#38BDF8",
            fontWeight: 700,
            letterSpacing: "2px",
          }}
        >
          <span>NA · DATA ENGINEER | DATA PLATFORM &amp; AI</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.1 }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: "28px", color: "#38BDF8", fontWeight: 600 }}>
            {PROFILE.brandPositioning}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#94A3B8",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            PySpark · Databricks · Delta Lake · Apache Spark · Kafka · AWS · Azure · Distributed Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>{PROFILE.location} · {PROFILE.experienceYears} Experience</span>
          <span>github.com/qazinalam</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
