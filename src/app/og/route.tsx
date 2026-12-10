import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { REALM_MAP } from "@/data/realms";
import type { SixRealmSlug } from "@/types/realm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = (searchParams.get("realm") || "opening") as string;
  const realm = REALM_MAP[key as SixRealmSlug];

  const badge = realm ? `REALM ${realm.number} · ${realm.domain}` : "REYAAN · MOHAMMED REYAAN N";
  const title = realm ? realm.title : "REYAAN — THE SIX REALMS";
  const subtitle = realm
    ? realm.summary
    : "Automation Engineer, Backend Developer & Graphic Designer. BUILD. AUTOMATE. DESIGN. CREATE.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 75% 30%, #1B242C 0%, #0C1014 70%)",
          color: "#EFEEED",
          border: "1px solid rgba(184, 168, 138, 0.3)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              backgroundColor: "#E5E5E5",
              color: "#22201D",
              padding: "8px 16px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            {badge}
          </span>
          <span
            style={{
              color: "#B8A88A",
              fontSize: "18px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            REYAAN.ME
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "#EFEEED",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#C8D1D6",
              maxWidth: "960px",
              fontFamily: "sans-serif",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(239, 238, 237, 0.16)",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#9AA7B0",
            fontFamily: "sans-serif",
            letterSpacing: "0.1em",
          }}
        >
          <span>MOHAMMED REYAAN N (REYAAN) · AUTOMATION · BACKEND · DESIGN</span>
          <span style={{ color: "#B8A88A" }}>github.com/mohammedreyaan177-lab</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
