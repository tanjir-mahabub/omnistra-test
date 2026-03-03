/**
 * Shared UI types used across components (buttons, tags, nav, etc.)
 */

export type ProductColor = "blue" | "black" | "grey" | "";
export type ProductSize = "small" | "medium" | "large";

export interface SonarButtonProps {
  href?: string;
  productColor?: ProductColor | string;
  productSize?: ProductSize | string;
  children: React.ReactNode;
  className?: string;
  noWrapper?: boolean;
}

export interface LinkLikeProps {
  href?: string;
  children: React.ReactNode;
  className?: string;
}
