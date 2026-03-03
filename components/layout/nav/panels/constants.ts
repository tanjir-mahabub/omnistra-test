import type { CSSProperties } from "react";

/** CDN base for nav assets. Keep in one place for easy updates. */
export const CDN = "https://cdn.prod.website-files.com/66eafaec075d9e2e60131e26";

/** Initial panel state (GSAP controls visibility). */
export const panelWrapperStyle: CSSProperties = {
  display: "none",
  opacity: 0,
};
