import type { Metadata } from "next";
import { BottomBar } from "@/components/BottomBar";
import { GeometricAccents } from "@/components/GeometricAccents";
import { JsonLd } from "@/components/JsonLd";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { ProjectShowcaseClient } from "@/components/ProjectShowcaseClient";
import { SITE_PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { PAGE_GUTTER_X } from "@/lib/layout";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full stack software engineering systems, data engineering pipelines, analytics models, DevOps infrastructure, and equity research tools by Lakshitha Sahabandu.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects — ${SITE_PROFILE.name}`,
    description:
      "Documented builds across full stack software engineering, data systems, DevOps, and equity research.",
    url: absoluteUrl("/projects"),
  },
};

export default function ProjectsPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Projects — ${SITE_PROFILE.name}`,
    description: metadata.description,
    url: absoluteUrl("/projects"),
    author: {
      "@type": "Person",
      name: SITE_PROFILE.name,
      url: SITE_PROFILE.url,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/projects/${project.slug}`),
        name: project.title,
      })),
    },
  };

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-transparent text-white lg:h-dvh lg:overflow-hidden">
      <JsonLd data={collectionJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PortfolioHeader />

      <main
        id="main-content"
        className={`relative z-10 flex w-full flex-1 flex-col justify-between pt-2 pb-6 lg:min-h-0 lg:pt-0 lg:pb-8 ${PAGE_GUTTER_X}`}
      >
        <PageTransitionShell>
          <GeometricAccents
            compact
            className="right-0 lg:top-[4.25rem] xl:top-[4.75rem]"
          />
          <ProjectShowcaseClient projects={PROJECTS} />
        </PageTransitionShell>
        <BottomBar />
      </main>
    </div>
  );
}
