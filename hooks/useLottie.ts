"use client";

import { useEffect, useRef } from "react";

export interface UseLottieOptions {
  path: string;
  loop?: boolean;
  autoplay?: boolean;
  renderer?: "svg" | "canvas" | "html";
  preserveAspectRatio?: string;
}

export function useLottie(options: UseLottieOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    path,
    loop = true,
    autoplay = true,
    renderer = "svg",
    preserveAspectRatio = "xMidYMid slice",
  } = options;

  const animationRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let cancelled = false;

    void import("lottie-web").then((lottie) => {
      if (cancelled || !containerRef.current) return;
      const animation = lottie.default.loadAnimation({
        container: containerRef.current,
        renderer,
        loop,
        autoplay,
        path,
        rendererSettings: { preserveAspectRatio },
      });
      animationRef.current = animation;
    });

    return () => {
      cancelled = true;
      animationRef.current?.destroy();
      animationRef.current = null;
    };
  }, [path, loop, autoplay, renderer, preserveAspectRatio]);

  return containerRef;
}
