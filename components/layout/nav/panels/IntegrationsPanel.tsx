"use client";

import { panelWrapperStyle, CDN } from "./constants";

export function IntegrationsPanel() {
  const stripeImg = `${CDN}/66fc000c87ace1e48d09740d_Frame%201362790250.avif`;
  const shopifyImg = `${CDN}/692d6eb75988c81ef29f0a3d_shopify%20nav.svg`;
  const wooImg = `${CDN}/697349f3b73a6f2ac3245c5c_navbar-woocommerce.svg`;
  return (
    <div className="c-nav_menu-wrapper" style={panelWrapperStyle}>
      <a href="#" className="c-nav_menu-link cc-large w-inline-block">
        <img theme="dark" loading="eager" alt="" src={CDN + "/6977d79c4ff1e272f4eee850_navbar-integrations__dark.svg"} className="c-nav_menu-link_img" />
        <img theme="light" loading="eager" alt="" src={CDN + "/6977d7c1a1d1e71238aff67a_navbar-integrations__light.svg"} className="c-nav_menu-link_img" />
        <div className="c-text-2">All Integrations</div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">Choose from hundreds of integrated platforms.</div>
        </div>
        <div className="c-nav_menu-link_btn-wrapper">
          <div product-size="small" product-color="grey" className="c-sonar-button">
            <div className="c-text-wr"><p className="c-button-display-medium">Learn more</p></div>
          </div>
        </div>
      </a>
      <div className="c-nav_col">
        <a href="#" className="c-nav_menu-link cc-horizontal w-inline-block">
          <div className="c-nav_menu-link__text-group">
            <div className="c-text-2">Stripe</div>
            <div className="c-text-5 cc-navbar-product">#1 Chargeback Solution for Stripe Merchants</div>
          </div>
          <img loading="eager" src={stripeImg} alt="Stripe logo" className="c-nav_menu-link_img cc-logos" />
        </a>
        <a href="#" className="c-nav_menu-link cc-horizontal w-inline-block">
          <div className="c-nav_menu-link__text-group">
            <div className="c-text-2">Shopify</div>
            <div className="c-text-5 cc-navbar-product">Powering 30k+ Shopify Merchants</div>
          </div>
          <img loading="eager" src={shopifyImg} alt="" className="c-nav_menu-link_img cc-logos" />
        </a>
        <a href="#" className="c-nav_menu-link cc-horizontal w-inline-block">
          <div className="c-nav_menu-link__text-group">
            <div className="c-text-2">WooCommerce</div>
            <div className="c-text-5 cc-navbar-product">Native WooCommerce Integration</div>
          </div>
          <img loading="eager" src={wooImg} alt="" className="c-nav_menu-link_img cc-logos" />
        </a>
      </div>
    </div>
  );
}
