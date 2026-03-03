"use client";

import { panelWrapperStyle, CDN } from "./constants";

function ProductLink({
  darkImg,
  lightImg,
  title,
  tag,
  description,
}: {
  darkImg: string;
  lightImg: string;
  title: string;
  tag?: string;
  description: string;
}) {
  return (
    <a href="#" className="c-nav_menu-link w-inline-block">
      <img theme="dark" loading="eager" alt="" src={`${CDN}/${darkImg}`} className="c-nav_menu-link_img cc-product" />
      <img theme="light" loading="eager" alt="" src={`${CDN}/${lightImg}`} className="c-nav_menu-link_img cc-product" />
      {tag ? (
        <div className="c-nav_menu-link_title-wrapper">
          <div className="c-text-2">{title}</div>
          <div product-size="small" product-color="grey" className={title === "Prevent" ? "c-nav-tag style-white" : "c-nav-tag"}>
            <div className="c-text-wr">
              <p className="c-button-display-medium cc-normal">{tag}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="c-text-2">{title}</div>
      )}
      <div className="c-nav_menu-link_text-wrapper">
        <div className="c-text-3">{description}</div>
      </div>
      <div className="c-nav_menu-link_btn-wrapper">
        <div product-size="small" product-color="grey" className="c-sonar-button">
          <div className="c-text-wr">
            <p className="c-button-display-medium">Learn more</p>
          </div>
        </div>
      </div>
    </a>
  );
}

export function ProductPanel() {
  return (
    <div className="c-nav_menu-wrapper" style={panelWrapperStyle}>
      <ProductLink
        darkImg="6981018e62de9a5aac9b2dcd_navbar-prod-prevent__dark.png"
        lightImg="698101984f1b59b480ad11b5_navbar-prod-prevent__light.png"
        title="Prevent"
        tag="NEW"
        description="Stop friendly fraud, block digital shoplifters & prevent the next chargeback before it happens."
      />
      <ProductLink
        darkImg="6981018e65e3406e194326b4_navbar-prod-automation__dark.png"
        lightImg="69810198107565148e09ae0f_navbar-prod-automation__light.png"
        title="Automation"
        description="Fully automated chargeback recovery with 4x ROI guarantee."
      />
      <ProductLink
        darkImg="6981018ebf1759172ed9b9f3_navbar-prod-alerts__dark.png"
        lightImg="69810198aa49ad937e0d64d8_navbar-prod-alerts__light.png"
        title="Alerts"
        description="Cut 90% of chargebacks before they happen, powered by Visa and Mastercard."
      />
      <ProductLink
        darkImg="6981018f41fe4021312a56cd_navbar-prod-insights__dark.png"
        lightImg="6981018f41fe4021312a56cd_navbar-prod-insights__dark.png"
        title="Insights"
        tag="FREE"
        description="Get a bird's-eye view into your payments and chargebacks, all in a single, powerful dashboard."
      />
      <ProductLink
        darkImg="6981018f9d38ca96315bca35_navbar-prod-connect__dark.png"
        lightImg="69810198964c486d34703cc3_navbar-prod-connect__light.png"
        title="Connect"
        tag="FOR PLATFORMS"
        description="Integrate Chargeflow into your platform, either via Embedding, Whitelabel or API."
      />
    </div>
  );
}
