"use client";

import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { DISCIPLINES, DISCIPLINE_MAP, type DisciplineId } from "@/data/profile";
import type { Project } from "@/data/projects";

type FilterValue = "all" | DisciplineId;

function isValidDiscipline(value: string | null): value is DisciplineId {
  return Boolean(value && value in DISCIPLINE_MAP);
}

interface ViewProps {
  projects: Project[];
  activeDiscipline: FilterValue;
  onSelectDiscipline?: (next: FilterValue) => void;
}

function ProjectShowcaseView({
  projects,
  activeDiscipline,
  onSelectDiscipline,
}: ViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    projects[0]?.slug ?? ""
  );

  const filtered =
    activeDiscipline === "all"
      ? projects
      : projects.filter((p) => p.disciplines.includes(activeDiscipline));

  const activeIndex = Math.max(
    0,
    filtered.findIndex((p) => p.slug === selectedSlug)
  );
  const activeProject = filtered[activeIndex] ?? filtered[0];

  function selectPrev() {
    if (filtered.length <= 1) return;
    const prevIdx = (activeIndex - 1 + filtered.length) % filtered.length;
    setSelectedSlug(filtered[prevIdx].slug);
  }

  function selectNext() {
    if (filtered.length <= 1) return;
    const nextIdx = (activeIndex + 1) % filtered.length;
    setSelectedSlug(filtered[nextIdx].slug);
  }

  if (!activeProject) {
    return null;
  }

  const primary = DISCIPLINE_MAP[activeProject.primaryDiscipline];

  return (
    <div className="flex flex-1 flex-col justify-between gap-5 lg:min-h-0 lg:gap-6">
      {/* Top Bar: Heading + Discipline Filter Pills + Stepper */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#18181b] pb-4 lg:flex-row lg:items-end">
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl xl:text-[2.65rem]">
              Selected <span className="text-[#F04E4E]">Projects</span>
            </h1>
            <span className="font-mono text-xs text-[#737373]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(filtered.length).padStart(2, "0")}
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <button
              type="button"
              onClick={() => onSelectDiscipline?.("all")}
              aria-pressed={activeDiscipline === "all"}
              className={`text-xs transition-colors sm:text-sm ${
                activeDiscipline === "all"
                  ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-8"
                  : "text-[#A3A3A3] hover:text-white"
              }`}
            >
              All ({projects.length})
            </button>

            {DISCIPLINES.map((discipline) => {
              const count = projects.filter((p) =>
                p.disciplines.includes(discipline.id)
              ).length;
              const active = activeDiscipline === discipline.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  onClick={() => onSelectDiscipline?.(discipline.id)}
                  aria-pressed={active}
                  className={`text-xs transition-colors sm:text-sm ${
                    active
                      ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-8"
                      : "text-[#A3A3A3] hover:text-white"
                  }`}
                >
                  {discipline.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Previous / Next Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={selectPrev}
            aria-label="Previous project"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26262a] bg-[#09090b] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={selectNext}
            aria-label="Next project"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26262a] bg-[#09090b] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Center Stage: Left Project List + Right Visual Spotlight */}
      <div className="grid flex-1 grid-cols-1 items-center gap-6 lg:min-h-0 lg:grid-cols-12 lg:gap-10">
        {/* Project Selector Rail */}
        <div
          role="tablist"
          aria-label="Projects index"
          className="order-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:order-1 lg:col-span-4 lg:max-h-[calc(100dvh-16rem)] lg:grid-cols-1 lg:gap-1 lg:overflow-y-auto lg:pr-1"
        >
          {filtered.map((project, idx) => {
            const isSelected = project.slug === activeProject.slug;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(project.slug)}
                className={`group flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-all xl:py-3 ${
                  isSelected
                    ? "border-[#F04E4E]/70 bg-[#0d0d10]"
                    : "border-[#16161a] bg-[#050507] hover:border-[#26262a] hover:bg-[#09090b]"
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? "text-[#F04E4E]" : "text-[#737373]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-medium xl:text-[15px] ${
                        isSelected
                          ? "text-white"
                          : "text-[#A3A3A3] group-hover:text-white"
                      }`}
                    >
                      {project.title}
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#737373]">
                      {DISCIPLINE_MAP[project.primaryDiscipline].shortName} ·{" "}
                      {project.impactMetric.value}
                    </p>
                  </div>
                </div>

                <ArrowRight
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    isSelected
                      ? "translate-x-0 text-[#F04E4E]"
                      : "text-[#52525b] opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Project Visual Preview & Details */}
        <div
          role="tabpanel"
          aria-label={activeProject.title}
          className="order-1 grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:order-2 lg:col-span-8 xl:gap-8"
        >
          <Link
            href={`/projects/${activeProject.slug}`}
            className="group relative block overflow-hidden rounded-xl border border-[#1e1e22] bg-[#0a0a0c] transition-colors hover:border-[#F04E4E]/60 md:col-span-7"
          >
            {activeProject.image ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={activeProject.image.src}
                  alt={activeProject.image.alt}
                  fill
                  preload
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] w-full items-center justify-center font-mono text-xs text-[#737373]">
                {activeProject.code}
              </div>
            )}
          </Link>

          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-[#F04E4E]">{primary.name}</span>
              <span className="text-[#52525b]">·</span>
              <span className="tabular-nums text-[#737373]">
                {activeProject.year}
              </span>
            </div>

            <h2 className="font-serif text-2xl font-bold leading-tight tracking-tight text-white xl:text-3xl 2xl:text-[2rem]">
              {activeProject.title}
            </h2>

            <p className="line-clamp-3 text-xs leading-relaxed text-[#A3A3A3] sm:text-sm">
              {activeProject.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#18181b] py-3 font-mono text-xs">
              <span className="text-[#737373]">
                {activeProject.impactMetric.label}:
              </span>
              <span className="font-semibold tabular-nums text-[#22D3EE]">
                {activeProject.impactMetric.value}
              </span>
            </div>

            <p className="font-mono text-[11px] leading-relaxed text-[#737373]">
              {activeProject.stack.slice(0, 5).join(" · ")}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="inline-flex items-stretch overflow-hidden rounded-lg bg-[#F04E4E] text-xs font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(240,78,78,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E]"
              >
                <span className="flex items-center px-5 py-2.5">
                  Case Study
                </span>
                <span className="flex items-center justify-center bg-white/15 px-3">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              {activeProject.links.repository && (
                <a
                  href={activeProject.links.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#F04E4E] pb-0.5 text-xs font-medium text-[#F04E4E] transition-colors hover:border-white hover:text-white"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectShowcaseWithSearchParams({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramDiscipline = searchParams.get("discipline");

  const activeDiscipline: FilterValue = isValidDiscipline(paramDiscipline)
    ? paramDiscipline
    : "all";

  function handleDisciplineChange(next: FilterValue) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      params.delete("discipline");
    } else {
      params.set("discipline", next);
    }
    const qs = params.toString();
    router.replace(qs ? `/projects?${qs}` : "/projects", { scroll: false });
  }

  return (
    <ProjectShowcaseView
      projects={projects}
      activeDiscipline={activeDiscipline}
      onSelectDiscipline={handleDisciplineChange}
    />
  );
}

export function ProjectShowcaseClient({ projects }: { projects: Project[] }) {
  return (
    <Suspense
      fallback={
        <ProjectShowcaseView projects={projects} activeDiscipline="all" />
      }
    >
      <ProjectShowcaseWithSearchParams projects={projects} />
    </Suspense>
  );
}
