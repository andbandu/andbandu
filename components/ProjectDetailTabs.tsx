"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { useIsClient, useReducedMotion, WebGLErrorBoundary } from "./CanvasUtils";

const Architecture3DGraph = dynamic(
  () =>
    import("./Architecture3DGraph").then((mod) => mod.Architecture3DGraph),
  { ssr: false }
);

type CaseTab = "overview" | "architecture" | "outcomes";

export function ProjectDetailTabs({ project }: { project: Project }) {
  const [tab, setTab] = useState<CaseTab>("overview");
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const isClient = useIsClient();
  const reducedMotion = useReducedMotion();
  const safeStageIdx = Math.min(activeStageIdx, Math.max(0, project.architecture.length - 1));
  const activeStage = project.architecture[safeStageIdx];

  return (
    <div className="space-y-4">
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
        <div className="animate-panel-in space-y-3 rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-4 sm:p-5">
          {/* Interactive 3D Data-Flow Topology */}
          <div className="relative h-[116px] overflow-hidden rounded-xl border border-[#18181b] bg-[#050507] sm:h-[124px]">
            <div className="pointer-events-none absolute inset-x-3 top-2 z-10 flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="truncate text-[#d4d4d4]">
                <span className="text-[#F04E4E]">{activeStage?.stage}</span>
                {activeStage ? ` · ${activeStage.component}` : ""}
              </span>
              <span className="shrink-0 text-[#737373]">3D Topology</span>
            </div>
            {isClient && (
              <WebGLErrorBoundary>
                <Architecture3DGraph
                  nodes={project.architecture}
                  activeIndex={safeStageIdx}
                  onSelectStage={setActiveStageIdx}
                  reducedMotion={reducedMotion}
                />
              </WebGLErrorBoundary>
            )}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {project.architecture.map((node, idx) => {
              const isSelected = idx === safeStageIdx;
              return (
                <button
                  key={node.stage}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  onMouseEnter={() => setActiveStageIdx(idx)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    isSelected
                      ? "border-[#F04E4E]/75 bg-[#0f0f13]"
                      : "border-[#18181b] bg-black hover:border-[#2e2e35]"
                  }`}
                >
                  <p className="font-mono text-[11px] text-[#F04E4E]">
                    {node.stage}
                  </p>
                  <h3 className="mt-0.5 text-sm font-medium text-white">
                    {node.component}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A3A3A3]">
                    {node.detail}
                  </p>
                </button>
              );
            })}
          </div>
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
