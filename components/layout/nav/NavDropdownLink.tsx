"use client";

import type { ReactNode } from "react";
import { NavDividerIcon, NavChevronIcon } from "./NavIcons";

export interface NavDropdownLinkProps {
  label: string;
  href?: string;
  /** No dropdown panel — simple link (e.g. Pricing) */
  noDropdown?: boolean;
  /** Mobile-only content (links list). Desktop panel is in nav-menus. */
  children?: ReactNode;
}

/**
 * Single nav item: divider + label + chevron, optional mobile children.
 * Use noDropdown for simple links. Preserves [nav-dropdown-link] / [no-dropdown] for GSAP.
 */
export function NavDropdownLink({ label, href = "#", noDropdown, children }: NavDropdownLinkProps) {
  if (noDropdown) {
    return (
      <a no-dropdown="" href={href} className="c-nav_link w-inline-block">
        <div className="c-text-4 cc-text-weight-500">{label}</div>
        <div className="c-nav-link-divider w-embed">
          <NavDividerIcon />
        </div>
      </a>
    );
  }

  return (
    <div nav-dropdown-link="" className="c-nav_link">
      <div className="c-nav-link-divider w-embed">
        <NavDividerIcon />
      </div>
      <div className="c-text-4 cc-text-weight-500">{label}</div>
      <div className="c-nav-link_arrow w-embed">
        <NavChevronIcon />
      </div>
      {children != null && (
        <div className="c-nav_mobile-links-wrapper">
          <div className="c-nav-mobile-drop_inner">{children}</div>
        </div>
      )}
      <a href={href} className="c-nav-link_desktop-link w-inline-block" />
    </div>
  );
}
