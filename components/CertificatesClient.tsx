"use client";

import {
  ArrowLeft,
  ArrowRight,
  Award,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  DISCIPLINES,
  DISCIPLINE_MAP,
  type CertificationItem,
  type DisciplineId,
} from "@/data/profile";

type FilterValue = "all" | DisciplineId;

export function CertificatesClient({
  items,
}: {
  items: readonly CertificationItem[];
}) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selectedId, setSelectedId] = useState<string>(
    items[0]?.credentialId ?? items[0]?.title ?? ""
  );

  const filtered =
    filter === "all"
      ? items
      : items.filter((cert) => cert.discipline === filter);

  const activeIndex = Math.max(
    0,
    filtered.findIndex(
      (c) => (c.credentialId ?? c.title) === selectedId
    )
  );
  const activeCert = filtered[activeIndex] ?? filtered[0];

  function selectPrev() {
    if (filtered.length <= 1) return;
    const prevIdx = (activeIndex - 1 + filtered.length) % filtered.length;
    const item = filtered[prevIdx];
    setSelectedId(item.credentialId ?? item.title);
  }

  function selectNext() {
    if (filtered.length <= 1) return;
    const nextIdx = (activeIndex + 1) % filtered.length;
    const item = filtered[nextIdx];
    setSelectedId(item.credentialId ?? item.title);
  }

  const availableDisciplines = DISCIPLINES.filter((d) =>
    items.some((c) => c.discipline === d.id)
  );

  if (!activeCert) {
    return null;
  }

  const activeDiscipline = DISCIPLINE_MAP[activeCert.discipline];

  return (
    <div className="flex flex-1 flex-col justify-between gap-5 lg:min-h-0 lg:gap-6">
      {/* Top Bar: Heading + Discipline Filter */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#18181b] pb-4 lg:flex-row lg:items-end">
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl xl:text-[2.65rem]">
              Verified <span className="text-[#F04E4E]">Certificates</span>
            </h1>
            <span className="font-mono text-xs text-[#737373]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(filtered.length).padStart(2, "0")}
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter certificates by discipline"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <button
              type="button"
              onClick={() => setFilter("all")}
              aria-pressed={filter === "all"}
              className={`text-xs transition-colors sm:text-sm ${
                filter === "all"
                  ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-8"
                  : "text-[#A3A3A3] hover:text-white"
              }`}
            >
              All ({items.length})
            </button>

            {availableDisciplines.map((d) => {
              const count = items.filter((c) => c.discipline === d.id).length;
              const active = filter === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setFilter(d.id)}
                  aria-pressed={active}
                  className={`text-xs transition-colors sm:text-sm ${
                    active
                      ? "font-medium text-[#F04E4E] underline decoration-[#F04E4E] decoration-2 underline-offset-8"
                      : "text-[#A3A3A3] hover:text-white"
                  }`}
                >
                  {d.shortName} ({count})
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
            aria-label="Previous certificate"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26262a] bg-[#09090b] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={selectNext}
            aria-label="Next certificate"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26262a] bg-[#09090b] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Center Stage: Left Credential List + Right Verification Card */}
      <div className="grid flex-1 grid-cols-1 items-center gap-6 lg:min-h-0 lg:grid-cols-12 lg:gap-10">
        <div
          role="tablist"
          aria-label="Certificates index"
          className="order-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:order-1 lg:col-span-6 lg:max-h-[calc(100dvh-16rem)] lg:grid-cols-1 lg:gap-1.5 lg:overflow-y-auto lg:pr-1"
        >
          {filtered.map((cert, idx) => {
            const key = cert.credentialId ?? cert.title;
            const isSelected = key === (activeCert.credentialId ?? activeCert.title);
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(key)}
                className={`group flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left transition-all xl:py-3.5 ${
                  isSelected
                    ? "border-[#F04E4E]/70 bg-[#0d0d10]"
                    : "border-[#16161a] bg-[#050507] hover:border-[#26262a] hover:bg-[#09090b]"
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-3.5">
                  <span
                    className={`font-mono text-xs tabular-nums ${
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
                      {cert.title}
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#737373]">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </div>

                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isSelected
                      ? "translate-x-0 text-[#F04E4E]"
                      : "text-[#52525b] opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Credential Verification Spotlight */}
        <div
          role="tabpanel"
          aria-label={activeCert.title}
          className="order-1 rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-6 sm:p-8 lg:order-2 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#18181b] pb-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#F04E4E]">
              <Award className="h-4 w-4" />
              <span>{activeDiscipline.name}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#34D399]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verified</span>
            </span>
          </div>

          <h2 className="mt-5 font-serif text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
            {activeCert.title}
          </h2>

          <p className="mt-2 text-sm text-[#A3A3A3] sm:text-base">
            Issued by <span className="text-white">{activeCert.issuer}</span>
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#18181b] py-4 font-mono text-xs">
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#737373]">
                Issued Year
              </dt>
              <dd className="mt-1 tabular-nums text-white">
                {activeCert.year}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#737373]">
                Credential ID
              </dt>
              <dd className="mt-1 truncate text-[#22D3EE]">
                {activeCert.credentialId ?? "Verified"}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            {activeCert.verifyUrl && (
              <a
                href={activeCert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-stretch overflow-hidden rounded-lg bg-[#F04E4E] text-xs font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(240,78,78,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E]"
              >
                <span className="flex items-center px-5 py-2.5">
                  Verify Credential
                </span>
                <span className="flex items-center justify-center bg-white/15 px-3">
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            )}

            <Link
              href={`/projects?discipline=${activeCert.discipline}`}
              className="inline-flex items-center gap-1.5 border-b border-[#F04E4E] pb-0.5 text-xs font-medium text-[#F04E4E] transition-colors hover:border-white hover:text-white"
            >
              <span>Related Projects</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
