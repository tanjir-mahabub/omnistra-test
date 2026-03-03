"use client";

import { useNav } from "@/hooks";
import { HeaderLogo } from "./HeaderLogo";
import { NavCTAButtons, NavDropdownLink, NavBurgerButton, ProductMobileLinks, NavMenus } from "./nav";

export default function Header() {
  useNav();

  return (
    <div nav-theme="dark">
      <div nav-full-blur="" className="c-nav_full-screen" style={{ display: "none", opacity: 0 }} />
      <header className="c-nav w-nav" nav="" data-collapse="small" role="banner">
        <div className="css__component w-embed" />
        <div nav-container="" className="c-nav-container">
          <HeaderLogo />
          <nav role="navigation" nav-menu="" className="c-nav_menu w-nav-menu" style={{ background: "none 0% 0% / auto repeat scroll padding-box border-box rgba(255, 255, 255, 0.1)", backdropFilter: "blur(15px)" }}>
            <NavCTAButtons variant="mobile" />
            <NavDropdownLink label="Product">
              <ProductMobileLinks />
            </NavDropdownLink>
            <NavDropdownLink label="Customers">
              <a href="#" className="c-nav_mobile-link">All Case Studies</a>
              <a href="#" className="c-nav_mobile-link">Obvi</a>
              <a href="#" className="c-nav_mobile-link">Elementor</a>
              <a href="#" className="c-nav_mobile-link">Wordtune</a>
              <a href="#" className="c-nav_mobile-link">Kyte</a>
            </NavDropdownLink>
            <NavDropdownLink label="Pricing" noDropdown />
            <NavDropdownLink label="Integrations">
              <a href="#" className="c-nav_mobile-link">All Integrations</a>
              <a href="#" className="c-nav_mobile-link">Stripe</a>
              <a href="#" className="c-nav_mobile-link">Shopify</a>
              <a href="#" className="c-nav_mobile-link">WooCommerce</a>
            </NavDropdownLink>
            <NavDropdownLink label="Resources">
              <a resource-link="article" href="#" className="c-nav_mobile-link">Blog</a>
              <a resource-link="webinar" href="#" className="c-nav_mobile-link">Webinars</a>
              <a resource-link="report" href="#" className="c-nav_mobile-link">Reports</a>
              <a resource-link="podcast" href="#" className="c-nav_mobile-link">Podcast</a>
              <a href="#" className="c-nav_mobile-link">ROI Calculator</a>
              <a href="#" className="c-nav_mobile-link">Reason Codes</a>
            </NavDropdownLink>
            <NavDropdownLink label="Company">
              <a href="#" className="c-nav_mobile-link">Who we are</a>
              <a href="#" className="c-nav_mobile-link">Brand</a>
              <a href="#" className="c-nav_mobile-link">Become a Partner</a>
              <a href="#" className="c-nav_mobile-link">Careers</a>
              <a href="#" className="c-nav_mobile-link">Contact us</a>
            </NavDropdownLink>
          </nav>
          <div className="c-nav-right_wrapper">
            <NavCTAButtons variant="desktop" style={{ willChange: "transform, opacity", translate: "none", rotate: "none", scale: "none", transform: "translate(0px, 0px)", opacity: 1, visibility: "inherit" }} />
            <NavCTAButtons variant="schedule" style={{ willChange: "transform, opacity", translate: "none", rotate: "none", scale: "none", pointerEvents: "none", transform: "translate(0px, 8px)", opacity: 0, visibility: "hidden" }} />
          </div>
          <NavBurgerButton />
        </div>
        <NavMenus />
        <div className="w-nav-overlay" id="nav-overlay"></div>
        </header>
    </div>
    );
}