import { ArrowLeft, ArrowRight } from "lucide-react";

export interface IndexFilterOption {
  id: string;
  label: string;
  count: number;
  active: boolean;
}

export function IndexPageHeader({
  eyebrow,
  title,
  activeIndex,
  total,
  filterLabel,
  filters,
  onSelectFilter,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
}: {
  eyebrow: string;
  title: string;
  activeIndex: number;
  total: number;
  filterLabel: string;
  filters: IndexFilterOption[];
  onSelectFilter: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-b border-[#16161a] pb-4 lg:flex-nowrap lg:gap-0">
      {/* Brand-Matched Title (Left Column — Aligns with "Lakshitha.") */}
      <div className="order-1 space-y-1 lg:w-44 lg:shrink-0 xl:w-52">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F04E4E]">
          {eyebrow}
        </p>
        <h1 className="inline-flex items-baseline font-serif text-2xl font-bold tracking-tight text-white sm:text-[26px] xl:text-3xl">
          <span>{title}</span>
          <span
            className="ml-0.5 inline-block h-1.5 w-1.5 translate-y-0.5 rounded-full bg-[#F04E4E] xl:h-2 xl:w-2"
            aria-hidden="true"
          />
        </h1>
      </div>

      {/* Discipline Filter Pills (Aligns with "hi@andbandu.com" Column 2 on Desktop) */}
      <div
        role="group"
        aria-label={filterLabel}
        className="order-3 flex w-full flex-wrap items-center gap-1.5 lg:order-2 lg:w-auto lg:flex-1 lg:pr-4"
      >
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelectFilter(option.id)}
            aria-pressed={option.active}
            className={`rounded-full border px-2.5 py-1 text-[11px] tracking-wide transition-colors sm:px-3 sm:text-xs ${
              option.active
                ? "border-[#F04E4E]/75 bg-[#F04E4E]/12 font-medium text-white"
                : "border-[#1c1c21] bg-[#070709] text-[#A3A3A3] hover:border-[#2e2e35] hover:text-white"
            }`}
          >
            <span>{option.label}</span>{" "}
            <span
              className={`font-mono text-[10px] tabular-nums ${
                option.active ? "text-[#F04E4E]" : "text-[#737373]"
              }`}
            >
              {option.count}
            </span>
          </button>
        ))}
      </div>

      {/* Counter & Stepper (Flush Right — Aligns with Header Menu Button) */}
      <div className="order-2 ml-auto flex shrink-0 items-center gap-3 lg:order-3">
        <span className="font-mono text-xs tabular-nums text-[#737373]">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label={prevLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#26262a] bg-[#09090b] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white xl:h-9 xl:w-9"
          >
            <ArrowLeft className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={nextLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#26262a] bg-[#09090b] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white xl:h-9 xl:w-9"
          >
            <ArrowRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
