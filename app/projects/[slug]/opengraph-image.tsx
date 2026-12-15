import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DISCIPLINE_MAP, SITE_PROFILE } from "@/data/profile";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

export const alt = `Project Case Study — ${SITE_PROFILE.name}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const geistRegular = await readFile(
  join(process.cwd(), "app/fonts/Geist-Regular.ttf")
);

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? `${SITE_PROFILE.name} Case Study`;
  const subtitle = project?.subtitle ?? SITE_PROFILE.bioShort;
  const primaryName = project
    ? DISCIPLINE_MAP[project.primaryDiscipline].name
    : "Software Engineering";
  const metricLabel = project?.impactMetric.label ?? "Domain";
  const metricValue = project?.impactMetric.value ?? SITE_PROFILE.domain;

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
          <div style={{ display: "flex", fontSize: 22, color: "#A3A3A3" }}>
            {`${SITE_PROFILE.domain} / ${project?.code ?? "WORK"}`}
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#F04E4E" }}>
            {primaryName}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 56,
              lineHeight: 1.1,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              color: "#A3A3A3",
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
            borderTop: "1px solid #1e1e22",
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex", gap: 18, fontSize: 18, color: "#737373" }}>
            {(project?.stack.slice(0, 5) ?? ["TypeScript", "Next.js"]).join(" · ")}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: 18, color: "#A3A3A3" }}>{`${metricLabel}:`}</span>
            <span style={{ fontSize: 26, color: "#22D3EE" }}>{metricValue}</span>
          </div>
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
