import { ViewTransition, type ReactNode } from "react";

const PAGE_STAGE_ENTER = {
  "scroll-down": "scroll-down",
  "scroll-up": "scroll-up",
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

const PAGE_STAGE_EXIT = {
  "scroll-down": "scroll-down",
  "scroll-up": "scroll-up",
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

export function PageTransitionShell({
  children,
  className = "relative flex flex-1 flex-col justify-between lg:min-h-0",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ViewTransition
      enter={PAGE_STAGE_ENTER}
      exit={PAGE_STAGE_EXIT}
      default="none"
    >
      <div className={className}>{children}</div>
    </ViewTransition>
  );
}
