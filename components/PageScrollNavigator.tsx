"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { getSectionIndex, SITE_SECTIONS } from "@/lib/layout";
import { SCENE_SIGNAL } from "@/lib/sceneSignal";

const WHEEL_THRESHOLD = 55;
const BOUNDARY_WHEEL_THRESHOLD = 110;
const NAV_COOLDOWN_MS = 850;
const WHEEL_ACCUM_RESET_MS = 220;

function isInsideInteractiveOrOpenModal(target: EventTarget | null): boolean {
  if (document.querySelector('[role="dialog"]')) {
    return true;
  }
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return Boolean(target.isContentEditable);
}

function canScrollWithinTarget(
  target: EventTarget | null,
  deltaY: number
): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 2
    ) {
      if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 2) {
        return true;
      }
      if (deltaY < 0 && node.scrollTop > 2) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function PageScrollNavigator() {
  const pathname = usePathname();
  const router = useRouter();
  const lockedUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchBoundaryRef = useRef<"top" | "bottom" | "locked" | null>(null);

  const currentIndex = getSectionIndex(pathname);

  useEffect(() => {
    if (currentIndex === -1) return;
    const prev = SITE_SECTIONS[currentIndex - 1];
    const next = SITE_SECTIONS[currentIndex + 1];
    if (prev) router.prefetch(prev.href);
    if (next) router.prefetch(next.href);
  }, [currentIndex, router]);

  useEffect(() => {
    if (currentIndex === -1) return;

    function navigateByOffset(delta: 1 | -1) {
      const now = Date.now();
      if (now < lockedUntilRef.current) return;

      const targetIndex = currentIndex + delta;
      if (targetIndex < 0 || targetIndex >= SITE_SECTIONS.length) return;

      lockedUntilRef.current = now + NAV_COOLDOWN_MS;
      wheelAccumRef.current = 0;
      SCENE_SIGNAL.scrollProgress = 0;
      SCENE_SIGNAL.scrollImpulse = delta;

      const transitionType = delta > 0 ? "scroll-down" : "scroll-up";
      router.push(SITE_SECTIONS[targetIndex].href, {
        scroll: true,
        transitionTypes: [transitionType],
      });
    }

    function onWheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (Math.abs(e.deltaY) < 4) return;
      if (isInsideInteractiveOrOpenModal(e.target)) return;
      if (canScrollWithinTarget(e.target, e.deltaY)) return;

      const now = Date.now();
      if (now < lockedUntilRef.current) {
        if (
          document.documentElement.scrollHeight <=
          window.innerHeight + 2
        ) {
          e.preventDefault();
        }
        return;
      }

      const isLockedViewport =
        document.documentElement.scrollHeight <= window.innerHeight + 2;
      const atTop = window.scrollY <= 2;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const targetIndex = currentIndex + direction;
      if (targetIndex < 0 || targetIndex >= SITE_SECTIONS.length) {
        wheelAccumRef.current = 0;
        return;
      }

      if (!isLockedViewport) {
        if (direction > 0 && !atBottom) return;
        if (direction < 0 && !atTop) return;
      } else {
        e.preventDefault();
      }

      // Reset accumulator if direction flips
      if (
        (wheelAccumRef.current > 0 && e.deltaY < 0) ||
        (wheelAccumRef.current < 0 && e.deltaY > 0)
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += e.deltaY;
      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
        SCENE_SIGNAL.scrollProgress = 0;
      }, WHEEL_ACCUM_RESET_MS);

      const threshold = isLockedViewport
        ? WHEEL_THRESHOLD
        : BOUNDARY_WHEEL_THRESHOLD;

      SCENE_SIGNAL.scrollProgress = Math.max(
        -1,
        Math.min(1, wheelAccumRef.current / threshold)
      );

      if (Math.abs(wheelAccumRef.current) >= threshold) {
        navigateByOffset(direction);
      }
    }

    function onTouchStart(e: TouchEvent) {
      if (e.touches.length !== 1) return;
      if (isInsideInteractiveOrOpenModal(e.target)) return;

      const touch = e.touches[0];
      touchStartYRef.current = touch.clientY;
      touchStartXRef.current = touch.clientX;

      const isLockedViewport =
        document.documentElement.scrollHeight <= window.innerHeight + 2;
      if (isLockedViewport) {
        touchBoundaryRef.current = "locked";
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        touchBoundaryRef.current = "bottom";
      } else {
        touchBoundaryRef.current = null;
      }
    }

    function onTouchEnd(e: TouchEvent) {
      if (
        touchStartYRef.current === null ||
        touchStartXRef.current === null ||
        touchBoundaryRef.current === null
      ) {
        touchStartYRef.current = null;
        touchStartXRef.current = null;
        touchBoundaryRef.current = null;
        return;
      }

      const touch = e.changedTouches[0];
      const diffY = touchStartYRef.current - touch.clientY;
      const diffX = Math.abs(touchStartXRef.current - touch.clientX);
      const boundary = touchBoundaryRef.current;

      touchStartYRef.current = null;
      touchStartXRef.current = null;
      touchBoundaryRef.current = null;

      if (Math.abs(diffY) < 75 || Math.abs(diffY) <= diffX * 1.4) return;

      if (diffY > 0 && (boundary === "locked" || boundary === "bottom")) {
        navigateByOffset(1);
      } else if (diffY < 0 && boundary === "locked") {
        navigateByOffset(-1);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isInsideInteractiveOrOpenModal(document.activeElement)) return;
      if (e.key === "PageDown") {
        if (
          document.documentElement.scrollHeight <=
          window.innerHeight + 2
        ) {
          e.preventDefault();
          navigateByOffset(1);
        }
      } else if (e.key === "PageUp") {
        if (
          document.documentElement.scrollHeight <=
          window.innerHeight + 2
        ) {
          e.preventDefault();
          navigateByOffset(-1);
        }
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [currentIndex, router]);

  return null;
}
