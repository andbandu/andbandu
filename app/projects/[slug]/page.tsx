import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BottomBar } from "@/components/BottomBar";
import { GeometricAccents } from "@/components/GeometricAccents";
import { JsonLd } from "@/components/JsonLd";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { ProjectDetailTabs } from "@/components/ProjectDetailTabs";
import { DISCIPLINE_MAP, SITE_PROFILE } from "@/data/profile";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { PAGE_GUTTER_X } from "@/lib/layout";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildProjectJsonLd,
} from "@/lib/seo";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    keywords: [
      ...project.stack,
      ...project.disciplines,
      SITE_PROFILE.name,
      "andbandu",
    ],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${project.title} — ${SITE_PROFILE.name}`,
      description: project.summary,
      url: absoluteUrl(`/projects/${project.slug}`),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${SITE_PROFILE.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const previousProject = index > 0 ? PROJECTS[index - 1] : null;
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;
  const primary = DISCIPLINE_MAP[project.primaryDiscipline];

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-transparent text-white lg:h-dvh lg:overflow-hidden">
      <JsonLd data={buildProjectJsonLd(project)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <PortfolioHeader />

      <main
        id="main-content"
        className={`relative z-10 flex w-full flex-1 flex-col justify-between pt-2 pb-6 lg:min-h-0 lg:pt-0 lg:pb-8 ${PAGE_GUTTER_X}`}
      >
        <PageTransitionShell>
          <GeometricAccents compact />

          <div className="grid flex-1 grid-cols-1 items-center gap-8 py-4 lg:min-h-0 lg:grid-cols-12 lg:gap-10 lg:py-0">
            {/* Left Visual & Navigation Column */}
            <div className="space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#737373]">
                <Link
                  href="/projects"
                  transitionTypes={["nav-back"]}
                  className="hover:text-white"
                >
                  Projects
                </Link>
              <span>/</span>
              <span className="text-[#F04E4E]">{primary.name}</span>
              <span>·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>

            <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-[2.65rem]">
              {project.title}
            </h1>

            <p className="text-sm text-[#A3A3A3]">{project.subtitle}</p>

            {project.image && (
              <div className="relative aspect-[16/10] w-full max-w-[600px] overflow-hidden rounded-xl border border-[#1e1e22] bg-[#0a0a0c]">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  preload
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-4 text-xs">
                {project.links.repository && (
                  <a
                    href={project.links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#F04E4E] pb-0.5 font-medium text-[#F04E4E] hover:border-white hover:text-white"
                  >
                    <span>Source Code</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#22D3EE] hover:underline"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                {previousProject && (
                  <Link
                    href={`/projects/${previousProject.slug}`}
                    transitionTypes={["nav-back"]}
                    aria-label={`Previous: ${previousProject.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#26262a] bg-[#0a0a0c] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                )}
                {nextProject && (
                  <Link
                    href={`/projects/${nextProject.slug}`}
                    transitionTypes={["nav-forward"]}
                    aria-label={`Next: ${nextProject.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#26262a] bg-[#0a0a0c] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Interactive Tabs */}
          <div className="lg:col-span-6">
            <ProjectDetailTabs project={project} />
          </div>
          </div>
        </PageTransitionShell>

        <BottomBar />
      </main>
    </div>
  );
}
