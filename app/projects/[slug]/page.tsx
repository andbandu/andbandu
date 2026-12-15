import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DISCIPLINE_MAP, SITE_PROFILE } from "@/data/profile";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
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
    keywords: [...project.stack, ...project.disciplines, SITE_PROFILE.name, "andbandu"],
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
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <JsonLd data={buildProjectJsonLd(project)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <PortfolioHeader />

      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-7xl px-6 pt-12 pb-28 sm:px-10 lg:px-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs text-[#737373]"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects" className="hover:text-white">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-[#A3A3A3]">{project.code}</span>
          </nav>

          <header className="mt-8 border-b border-[#1e1e22] pb-12">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#737373]">
              <span className="text-[#F04E4E]">{primary.name}</span>
              <span>·</span>
              <span className="tabular-nums">{project.year}</span>
              <span>·</span>
              <span>{project.status}</span>
            </div>

            <h1 className="mt-4 max-w-4xl font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#A3A3A3]">
              {project.subtitle}
            </p>

            {project.image && (
              <div className="mt-10 overflow-hidden rounded-2xl border border-[#1e1e22] bg-[#0b0b0d]">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={1280}
                  height={800}
                  className="aspect-[16/10] w-full object-cover"
                  priority
                />
              </div>
            )}
          </header>

          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-12 lg:col-span-8">
              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                  Context & Problem
                </h2>
                <p className="text-base leading-relaxed text-[#d4d4d4] sm:text-lg">
                  {project.problem}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                  Approach
                </h2>
                <p className="text-base leading-relaxed text-[#d4d4d4] sm:text-lg">
                  {project.solution}
                </p>
              </section>

              <ArchitectureDiagram nodes={project.architecture} />

              <section className="space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                  Engineering Decisions & Trade-offs
                </h2>
                <ul className="space-y-3 text-base leading-relaxed text-[#d4d4d4]">
                  {project.engineeringDecisions.map((decision) => (
                    <li key={decision} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#F04E4E]">—</span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                  Observed Results
                </h2>
                <ul className="space-y-3 text-base leading-relaxed text-[#d4d4d4]">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#22D3EE]">—</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-10 border-t border-[#1e1e22] pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  Key Figures
                </p>
                <dl className="mt-4 divide-y divide-[#1e1e22] border-y border-[#1e1e22]">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-baseline justify-between py-3 text-sm"
                    >
                      <dt className="text-[#A3A3A3]">{metric.label}</dt>
                      <dd className="font-mono font-medium tabular-nums text-[#22D3EE]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  Disciplines
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {project.disciplines.map((disciplineId) => (
                    <li key={disciplineId}>
                      <Link
                        href={`/projects?discipline=${disciplineId}`}
                        className="text-[#d4d4d4] hover:text-[#F04E4E]"
                      >
                        {DISCIPLINE_MAP[disciplineId].name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  Stack
                </p>
                <p className="mt-3 font-mono text-xs leading-relaxed text-[#A3A3A3]">
                  {project.stack.join(" · ")}
                </p>
              </div>

              {(project.links.live || project.links.repository) && (
                <div className="space-y-2.5 border-t border-[#1e1e22] pt-6 font-mono text-xs">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#F04E4E] hover:underline"
                    >
                      Live deployment ↗
                    </a>
                  )}
                  {project.links.repository && (
                    <a
                      href={project.links.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#A3A3A3] hover:text-white"
                    >
                      Source repository ↗
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>

          <nav
            aria-label="Project navigation"
            className="mt-20 grid gap-8 border-t border-[#1e1e22] pt-10 sm:grid-cols-2"
          >
            {previousProject ? (
              <Link href={`/projects/${previousProject.slug}`} className="group">
                <span className="font-mono text-xs text-[#737373]">
                  ← Previous
                </span>
                <p className="mt-1.5 font-serif text-lg font-bold text-white group-hover:text-[#F04E4E]">
                  {previousProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group sm:text-right"
              >
                <span className="font-mono text-xs text-[#737373]">
                  Next →
                </span>
                <p className="mt-1.5 font-serif text-lg font-bold text-white group-hover:text-[#F04E4E]">
                  {nextProject.title}
                </p>
              </Link>
            )}
          </nav>
        </article>
      </main>

      <SiteFooter />
      <FloatingChatWidget />
    </div>
  );
}
