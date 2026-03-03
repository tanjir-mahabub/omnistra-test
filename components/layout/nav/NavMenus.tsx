"use client";

import { ProductPanel } from "./panels/ProductPanel";
import { CustomersPanel } from "./panels/CustomersPanel";
import { IntegrationsPanel } from "./panels/IntegrationsPanel";
import { ResourcesPanel } from "./panels/ResourcesPanel";
import { CompanyPanel } from "./panels/CompanyPanel";

/** Desktop mega menu panels. Order must match [nav-menu] dropdown link indices for GSAP. */
export function NavMenus() {
  return (
    <div nav-menus="" className="c-nav_menus" style={{ height: "0em", display: "none", opacity: 1 }}>
      <ProductPanel />
      <CustomersPanel />
      <IntegrationsPanel />
      <ResourcesPanel />
      <CompanyPanel />
    </div>
  );
}
