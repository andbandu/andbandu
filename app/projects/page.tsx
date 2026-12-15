import type { Metadata } from "next";
import { Suspense } from "react";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { ProjectShowcaseClient } from "@/components/ProjectShowcaseClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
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

function ProjectsFallback() {
  return (
    <div className="space-y-8">
      <div className="h-14 border-b border-[#1e1e22]" />
      <div className="grid gap-12 md:grid-cols-2">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="aspect-[16/10] animate-pulse rounded-xl border border-[#1e1e22] bg-[#0b0b0d]"
          />
        ))}
      </div>
    </div>
  );
}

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
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <JsonLd data={collectionJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PortfolioHeader />

      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-7xl px-6 pt-14 pb-28 sm:px-10 sm:pt-20 lg:px-14">
          <div className="border-b border-[#1e1e22] pb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F04E4E]">
              Portfolio · {PROJECTS.length} Projects
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Projects
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              Scalable web platforms, analytical pipelines, cloud infrastructure, and equity valuation tools.
            </p>
          </div>

          <div className="pt-10">
            <Suspense fallback={<ProjectsFallback />}>
              <ProjectShowcaseClient projects={PROJECTS} />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingChatWidget />
    </div>
  );
}
