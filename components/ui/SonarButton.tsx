"use client";

import type { SonarButtonProps } from "@/types";
import { ArrowIcon } from "./icons";

export type { SonarButtonProps } from "@/types";

export function SonarButton({
  href = "#",
  productColor = "blue",
  productSize = "medium",
  children,
  className,
  noWrapper = false,
}: SonarButtonProps) {
  const link = (
    <a
      className={"c-sonar-button w-inline-block" + (className ? " " + className : "")}
      product-color={productColor || undefined}
      href={href}
      product-size={productSize}
    >
      <div className="c-text-wr">
        <p className="c-button-display-medium">{children}</p>
      </div>
      <div className="c-button-arrow">
        <div className="c-button-embed w-embed">
          <ArrowIcon />
        </div>
      </div>
    </a>
  );

  if (noWrapper) return link;
  return <div className="c-button-wrapper">{link}</div>;
}
