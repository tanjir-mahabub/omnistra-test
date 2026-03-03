/* Custom HTML/React attributes used by nav and design system */
import type {} from "react";

declare module "react" {
  interface HTMLAttributes<T> {
    nav?: string;
    theme?: string;
    "nav-theme"?: string;
    "nav-container"?: string;
    "nav-menu"?: string;
    "nav-dropdown-link"?: string;
    "no-dropdown"?: string;
    "nav-menu-btn"?: string;
    "nav-menus"?: string;
    "nav-full-blur"?: string;
    "logo-text"?: string;
    "resource-link"?: string;
    "product-color"?: string;
    "product-size"?: string;
  }
  interface ImgHTMLAttributes<T> {
    theme?: string;
  }
}
