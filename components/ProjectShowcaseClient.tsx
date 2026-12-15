"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { DISCIPLINES, DISCIPLINE_MAP, type DisciplineId } from "@/data/profile";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type FilterValue = "all" | DisciplineId;
type ViewMode = "gallery" | "table";

function isValidDiscipline(value: string | null): value is DisciplineId {
  return Boolean(value && value in DISCIPLINE_MAP);
}

export function ProjectShowcaseClient({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramDiscipline = searchParams.get("discipline");

  const activeDiscipline: FilterValue = isValidDiscipline(paramDiscipline)
    ? paramDiscipline
    : "all";

  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");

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

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesDiscipline =
        activeDiscipline === "all" ||
        project.disciplines.includes(activeDiscipline);
      if (!matchesDiscipline) return false;
      if (!normalized) return true;
      const haystack = [
        project.code,
        project.title,
        project.subtitle,
        project.summary,
        ...project.stack,
        ...project.disciplines.map((d) => DISCIPLINE_MAP[d].name),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [projects, activeDiscipline, query]);

  return (
    <div className="space-y-12">
      <div className="space-y-5 border-b border-[#1e1e22] pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by technology, domain, or title..."
              className="w-full max-w-md border-b border-[#2e2e35] bg-transparent py-2.5 text-sm text-white placeholder:text-[#737373] focus:border-[#F04E4E] focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Layout toggle"
            className="flex items-center gap-5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              aria-pressed={viewMode === "gallery"}
              className={
                viewMode === "gallery"
                  ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] underline-offset-4"
                  : "text-[#737373] hover:text-white"
              }
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-pressed={viewMode === "table"}
              className={
                viewMode === "table"
                  ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] underline-offset-4"
                  : "text-[#737373] hover:text-white"
              }
            >
              Index
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => handleDisciplineChange("all")}
            aria-pressed={activeDiscipline === "all"}
            className={`text-sm transition-colors ${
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
                onClick={() => handleDisciplineChange(discipline.id)}
                aria-pressed={active}
                className={`text-sm transition-colors ${
                  active
                    ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-8"
                    : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {discipline.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16">
          <p className="text-base text-[#A3A3A3]">
            No projects matched that filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleDisciplineChange("all");
            }}
            className="mt-4 font-mono text-xs font-medium text-[#F04E4E] hover:underline"
          >
            Reset filters →
          </button>
        </div>
      ) : viewMode === "gallery" ? (
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-12">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} priority={idx < 2} />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#2e2e35] font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                <th className="py-3.5 pr-4 font-normal">ID</th>
                <th className="py-3.5 pr-4 font-normal">Project</th>
                <th className="py-3.5 pr-4 font-normal">Primary</th>
                <th className="py-3.5 pr-4 font-normal">Stack</th>
                <th className="py-3.5 pr-4 font-normal">Metric</th>
                <th className="py-3.5 text-right font-normal">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e1e22]">
              {filtered.map((project) => (
                <tr key={project.slug} className="group">
                  <td className="whitespace-nowrap py-5 pr-4 font-mono text-xs text-[#737373]">
                    {project.code}
                  </td>
                  <td className="py-5 pr-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-medium text-white group-hover:text-[#F04E4E]"
                    >
                      {project.title}
                    </Link>
                    <p className="mt-1 text-xs text-[#737373]">
                      {project.subtitle}
                    </p>
                  </td>
                  <td className="whitespace-nowrap py-5 pr-4 font-mono text-xs text-[#A3A3A3]">
                    {DISCIPLINE_MAP[project.primaryDiscipline].shortName}
                  </td>
                  <td className="py-5 pr-4 font-mono text-xs text-[#737373]">
                    {project.stack.slice(0, 3).join(", ")}
                  </td>
                  <td className="whitespace-nowrap py-5 pr-4 font-mono text-xs tabular-nums text-[#22D3EE]">
                    {project.impactMetric.value}
                  </td>
                  <td className="whitespace-nowrap py-5 text-right font-mono text-xs tabular-nums text-[#737373]">
                    {project.year}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
