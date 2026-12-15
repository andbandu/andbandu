"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getNavigationTransitionTypes,
  getSectionIndex,
  SITE_SECTIONS,
} from "@/lib/layout";

export function SectionScrollIndicator() {
  const pathname = usePathname();
  const activeIdx = getSectionIndex(pathname);

  if (activeIdx === -1) {
    return null;
  }

  const nextSection =
    activeIdx < SITE_SECTIONS.length - 1
      ? SITE_SECTIONS[activeIdx + 1]
      : SITE_SECTIONS[0];
  const isLast = activeIdx === SITE_SECTIONS.length - 1;
  const activeSection = SITE_SECTIONS[activeIdx];

  return (
    <div
      style={{ viewTransitionName: "site-section-nav" }}
      className="pointer-events-auto hidden items-center gap-3 rounded-full border border-[#1e1e22]/90 bg-black/75 px-3.5 py-1.5 backdrop-blur-sm lg:inline-flex"
    >
      <div className="flex items-center gap-1.5" aria-label="Page sections">
        {SITE_SECTIONS.map((section, idx) => {
          const isActive = idx === activeIdx;
          return (
            <Link
              key={section.href}
              href={section.href}
              transitionTypes={getNavigationTransitionTypes(pathname, section.href)}
              aria-label={`Go to ${section.label}`}
              aria-current={isActive ? "page" : undefined}
              title={section.label}
              className="flex h-4 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04E4E]"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-5 bg-[#F04E4E]"
                    : "w-1.5 bg-[#52525b] hover:bg-[#D4D4D4]"
                }`}
              />
            </Link>
          );
        })}
      </div>

      <span className="h-3 w-px bg-[#26262a]" aria-hidden="true" />

      <Link
        href={nextSection.href}
        transitionTypes={getNavigationTransitionTypes(pathname, nextSection.href)}
        aria-label={
          isLast
            ? `Back to top: ${nextSection.label}`
            : `Scroll to ${nextSection.label}`
        }
        className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-[#A3A3A3] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04E4E]"
      >
        <span className="tabular-nums text-[#737373]">
          {activeSection.index}
        </span>
        <span className="hidden xl:inline">
          {isLast ? "Top" : "Scroll"}
        </span>
        {isLast ? (
          <ArrowUp className="animate-scroll-cue h-3 w-3 text-[#F04E4E]" />
        ) : (
          <ArrowDown className="animate-scroll-cue h-3 w-3 text-[#F04E4E]" />
        )}
      </Link>
    </div>
  );
}
