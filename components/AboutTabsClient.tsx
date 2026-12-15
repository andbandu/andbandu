"use client";

import {
  ArrowRight,
  BarChart3,
  Cloud,
  Code2,
  Database,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  DISCIPLINES,
  SITE_PROFILE,
  type DisciplineId,
} from "@/data/profile";

type AboutTab = "skills" | "experience";

const DISCIPLINE_ICONS: Record<DisciplineId, typeof Code2> = {
  "software-engineering": Code2,
  "data-engineering": Database,
  "data-analytics": BarChart3,
  devops: Cloud,
  "equity-research": TrendingUp,
};

export function AboutTabsClient() {
  const [tab, setTab] = useState<AboutTab>("skills");
  const [activeDisciplineId, setActiveDisciplineId] = useState<DisciplineId>(
    "software-engineering"
  );

  const activeDiscipline =
    DISCIPLINES.find((d) => d.id === activeDisciplineId) ?? DISCIPLINES[0];
  const Icon = DISCIPLINE_ICONS[activeDiscipline.id];

  return (
    <div className="space-y-5">
      {/* Tab Switcher */}
      <div
        role="tablist"
        aria-label="Profile details"
        className="flex items-center gap-6 border-b border-[#18181b] pb-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "skills"}
          onClick={() => setTab("skills")}
          className={`text-sm transition-colors ${
            tab === "skills"
              ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-[14px]"
              : "text-[#A3A3A3] hover:text-white"
          }`}
        >
          Multi-Skill Stack (5)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "experience"}
          onClick={() => setTab("experience")}
          className={`text-sm transition-colors ${
            tab === "experience"
              ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-[14px]"
              : "text-[#A3A3A3] hover:text-white"
          }`}
        >
          Experience
        </button>
      </div>

      {tab === "skills" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {DISCIPLINES.map((d) => {
              const selected = d.id === activeDiscipline.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDisciplineId(d.id)}
                  aria-pressed={selected}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                    selected
                      ? "border-[#F04E4E] bg-[#F04E4E] text-white"
                      : "border-[#1e1e22] bg-[#0a0a0c] text-[#A3A3A3] hover:border-[#2e2e35] hover:text-white"
                  }`}
                >
                  {d.index} · {d.shortName}
                </button>
              );
            })}
          </div>

          <div
            key={activeDiscipline.id}
            className="animate-panel-in rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#26262a] bg-black text-[#F04E4E]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#F04E4E]">
                    {activeDiscipline.isPrimary
                      ? "Primary Craft"
                      : "Supporting Specialty"}
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {activeDiscipline.name}
                  </h2>
                </div>
              </div>

              <Link
                href={`/projects?discipline=${activeDiscipline.id}`}
                transitionTypes={["scroll-up"]}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE] hover:underline"
              >
                <span>Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3]">
              {activeDiscipline.summary}
            </p>

            <ul className="mt-4 grid gap-2 text-xs text-[#d4d4d4] sm:grid-cols-2">
              {activeDiscipline.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <span className="text-[#F04E4E]">—</span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-[#18181b] pt-4 font-mono text-xs text-[#22D3EE]">
              {activeDiscipline.stack.join(" · ")}
            </p>
          </div>
        </div>
      ) : (
        <div className="animate-panel-in space-y-4 lg:max-h-[calc(100dvh-19rem)] lg:overflow-y-auto lg:pr-1">
          {SITE_PROFILE.experience.map((item) => (
            <div
              key={item.period}
              className="rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl font-bold text-white">
                  {item.role}
                </h2>
                <span className="font-mono text-xs text-[#737373]">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#F04E4E]">
                {item.scope}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3A3]">
                {item.summary}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#d4d4d4]">
                {item.highlights.map((h) => (
                  <li key={h}>— {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
