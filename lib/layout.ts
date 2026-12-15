export const PAGE_GUTTER_X =
  "px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24";

export const SITE_SECTIONS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/projects", label: "Projects", index: "02" },
  { href: "/certificates", label: "Certificates", index: "03" },
  { href: "/about", label: "About & Skills", index: "04" },
  { href: "/contact", label: "Contact", index: "05" },
] as const;

export type NavigationTransitionType =
  | "scroll-down"
  | "scroll-up"
  | "nav-forward"
  | "nav-back";

export function normalizeSectionPath(pathname: string): string {
  if (pathname !== "/" && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function getSectionIndex(pathname: string): number {
  const normalized = normalizeSectionPath(pathname);
  return SITE_SECTIONS.findIndex((section) => section.href === normalized);
}

export function getNavigationTransitionTypes(
  fromPath: string,
  toPath: string
): [NavigationTransitionType] {
  const fromNorm = normalizeSectionPath(fromPath);
  const toNorm = normalizeSectionPath(toPath);

  if (fromNorm === "/projects" && toNorm.startsWith("/projects/")) {
    return ["nav-forward"];
  }
  if (fromNorm.startsWith("/projects/") && toNorm === "/projects") {
    return ["nav-back"];
  }

  const fromIdx = getSectionIndex(fromNorm);
  const toIdx = getSectionIndex(toNorm);

  if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
    return [toIdx > fromIdx ? "scroll-down" : "scroll-up"];
  }

  return ["scroll-down"];
}
