"use client";

import { useEffect } from "react";
import { initNav } from "@/lib/nav-gsap";

/**
 * Initializes global nav behavior (GSAP + ScrollTrigger) and returns cleanup on unmount.
 * Use once in the layout/header component that owns the [nav] element.
 */
export function useNav(): void {
  useEffect(() => {
    const cleanup = initNav();
    return cleanup;
  }, []);
}
