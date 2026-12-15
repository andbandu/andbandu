export function GeometricAccents({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const positionClass =
    className ??
    (compact
      ? "right-0 lg:top-2"
      : "right-0 lg:top-5 xl:top-7");

  return (
    <div
      className={`pointer-events-none absolute z-20 hidden flex-col items-end lg:flex ${positionClass}`}
      aria-hidden="true"
    >
      <div
        className={
          compact
            ? "animate-float-slow relative mr-5 h-11 w-11 rounded-full border-2 border-[#22D3EE] xl:mr-6 xl:h-12 xl:w-12"
            : "animate-float-slow relative mr-8 h-14 w-14 rounded-full border-2 border-[#22D3EE] xl:mr-10 xl:h-16 xl:w-16 2xl:mr-12 2xl:h-[72px] 2xl:w-[72px]"
        }
      >
        <span
          className={
            compact
              ? "animate-float-reverse absolute -top-1.5 -right-2 h-4 w-4 rounded-full border-2 border-[#F04E4E] xl:h-4.5 xl:w-4.5"
              : "animate-float-reverse absolute -top-2 -right-2 h-5 w-5 rounded-full border-2 border-[#F04E4E] xl:h-6 xl:w-6"
          }
        />
      </div>
      <span
        className={
          compact
            ? "animate-pulse mt-4 block h-3.5 w-3.5 rounded-full bg-[#22D3EE] xl:h-4 xl:w-4"
            : "animate-pulse mt-7 block h-6 w-6 rounded-full bg-[#22D3EE] xl:mt-8 xl:h-7 xl:w-7"
        }
      />
    </div>
  );
}
