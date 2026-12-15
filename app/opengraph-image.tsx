import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_PROFILE } from "@/data/profile";

export const alt = `${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const geistRegular = await readFile(
  join(process.cwd(), "app/fonts/Geist-Regular.ttf")
);

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          color: "#ffffff",
          padding: "58px 68px",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #1e1e22",
            paddingBottom: 22,
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: "#ffffff" }}>
            {SITE_PROFILE.shortName}
            <span style={{ color: "#F04E4E" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#22D3EE" }}>
            {`${SITE_PROFILE.domain} · ${SITE_PROFILE.location}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              fontSize: 64,
              lineHeight: 1.08,
              color: "#ffffff",
            }}
          >
            <span>Hi, I&apos;m</span>
            <span style={{ color: "#F04E4E" }}>{SITE_PROFILE.name}</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#d4d4d4",
            }}
          >
            {`${SITE_PROFILE.roleTagline} · Data · DevOps · Equity Research`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1e1e22",
            paddingTop: 22,
            fontSize: 20,
            color: "#A3A3A3",
          }}
        >
          <span>{SITE_PROFILE.email}</span>
          <span>github.com/andbandu</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: geistRegular,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
