"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { SCENE_SIGNAL } from "@/lib/sceneSignal";
import { useIsClient, useReducedMotion, WebGLErrorBoundary } from "./CanvasUtils";

const AmbientSceneCanvas = dynamic(
  () =>
    import("./AmbientSceneCanvas").then((mod) => mod.AmbientSceneCanvas),
  { ssr: false }
);

export function AmbientCanvasMount() {
  const isClient = useIsClient();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isClient) return;
    function onPointerMove(e: PointerEvent) {
      SCENE_SIGNAL.pointerX =
        (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      SCENE_SIGNAL.pointerY =
        -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <WebGLErrorBoundary>
        <AmbientSceneCanvas reducedMotion={reducedMotion} />
      </WebGLErrorBoundary>
    </div>
  );
}
