"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";

type CaseTab = "overview" | "architecture" | "outcomes";

export function ProjectDetailTabs({ project }: { project: Project }) {
  const [tab, setTab] = useState<CaseTab>("overview");

  return (
    <div className="space-y-5">
      {/* Metrics Strip */}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[#1e1e22] bg-[#0a0a0c] px-3.5 py-3"
          >
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
              {metric.label}
            </dt>
            <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-[#22D3EE]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Case Study Section Switcher */}
      <div
        role="tablist"
        aria-label="Case study sections"
        className="flex flex-wrap items-center gap-6 border-b border-[#18181b] pb-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "overview"}
          onClick={() => setTab("overview")}
          className={`text-xs transition-colors sm:text-sm ${
            tab === "overview"
              ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-[14px]"
              : "text-[#A3A3A3] hover:text-white"
          }`}
        >
          Problem & Approach
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "architecture"}
          onClick={() => setTab("architecture")}
          className={`text-xs transition-colors sm:text-sm ${
            tab === "architecture"
              ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-[14px]"
              : "text-[#A3A3A3] hover:text-white"
          }`}
        >
          Architecture ({project.architecture.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "outcomes"}
          onClick={() => setTab("outcomes")}
          className={`text-xs transition-colors sm:text-sm ${
            tab === "outcomes"
              ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-[14px]"
              : "text-[#A3A3A3] hover:text-white"
          }`}
        >
          Decisions & Impact
        </button>
      </div>

      {tab === "overview" && (
        <div className="animate-panel-in space-y-4 rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-5 sm:p-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F04E4E]">
              Problem Statement
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d4]">
              {project.problem}
            </p>
          </div>
          <div className="border-t border-[#18181b] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
              Engineering Approach
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d4]">
              {project.solution}
            </p>
          </div>
          <p className="border-t border-[#18181b] pt-3 font-mono text-xs text-[#737373]">
            {project.stack.join(" · ")}
          </p>
        </div>
      )}

      {tab === "architecture" && (
        <div className="animate-panel-in grid gap-3 rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-5 sm:grid-cols-2 sm:p-6">
          {project.architecture.map((node) => (
            <div
              key={node.stage}
              className="rounded-xl border border-[#18181b] bg-black p-3.5"
            >
              <p className="font-mono text-[11px] text-[#F04E4E]">
                {node.stage}
              </p>
              <h3 className="mt-1 text-sm font-medium text-white">
                {node.component}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === "outcomes" && (
        <div className="animate-panel-in grid gap-4 rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F04E4E]">
              Key Decisions
            </p>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#d4d4d4]">
              {project.engineeringDecisions.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="text-[#F04E4E]">—</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
              Observed Results
            </p>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#d4d4d4]">
              {project.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <span className="text-[#22D3EE]">—</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
