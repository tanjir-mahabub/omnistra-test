"use client";

import { panelWrapperStyle, CDN } from "./constants";

export function CompanyPanel() {
  return (
    <div className="c-nav_menu-wrapper" style={panelWrapperStyle}>
      <a href="#" className="c-nav_menu-link cc-large w-inline-block">
        <img theme="dark" loading="eager" alt="" src={`${CDN}/6977da1baaae0e477e381257_navbar-comp-who__dark.svg`} className="c-nav_menu-link_img" />
        <img theme="light" loading="eager" alt="" src={`${CDN}/6977da33da0bb7c4c2213c00_navbar-comp-who__light.svg`} className="c-nav_menu-link_img" />
        <div className="c-text-2">Who We Are</div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">The story behind the Chargeflow.</div>
        </div>
        <div className="c-nav_menu-link_btn-wrapper">
          <div product-size="small" product-color="grey" className="c-sonar-button">
            <div className="c-text-wr">
              <p className="c-button-display-medium">Learn more</p>
            </div>
          </div>
        </div>
      </a>
      <div className="c-nav_col grid-4">
        <a href="#" className="c-nav_menu-link v2 w-inline-block">
          <img src={`${CDN}/6977db10e25a7d1afddf6ce0_navbar-comp-brand__dark.svg`} loading="eager" theme="dark" alt="" className="c-nav_menu-link_img cc-v2" />
          <img src={`${CDN}/6977db1978827da3809d840e_navbar-comp-brand__light.svg`} loading="eager" theme="light" alt="" className="c-nav_menu-link_img cc-v2" />
          <div className="c-nav_menu-link_wrap">
            <div className="c-text-2">Brand</div>
          </div>
        </a>
        <a href="#" className="c-nav_menu-link v2 w-inline-block">
          <img src={`${CDN}/6977db10724baedaba0d4bea_navbar-comp-careers__dark.svg`} loading="eager" theme="dark" alt="" className="c-nav_menu-link_img cc-v2" />
          <img src={`${CDN}/6977db196a2036994ced179a_navbar-comp-careers__light.svg`} loading="eager" theme="light" alt="" className="c-nav_menu-link_img cc-v2" />
          <div className="c-nav_menu-link_wrap">
            <div className="c-text-2">Careers</div>
            <p className="c-nav_menu-link__sub-label">We&apos;re Hiring!</p>
          </div>
        </a>
        <a href="#" className="c-nav_menu-link v2 w-inline-block">
          <img src={`${CDN}/6977db109dd222e72eab885f_navbar-comp-partner__dark.svg`} loading="eager" theme="dark" alt="" className="c-nav_menu-link_img cc-v2" />
          <img src={`${CDN}/6977db19e5939406d2ce2cd0_navbar-comp-partner__light.svg`} loading="eager" theme="light" alt="" className="c-nav_menu-link_img cc-v2" />
          <div className="c-nav_menu-link_wrap">
            <div className="c-text-2">Become a Partner</div>
          </div>
        </a>
        <a href="#" className="c-nav_menu-link v2 w-inline-block">
          <img src={`${CDN}/6977db10e0dbecfd10af0e67_navbar-comp-contact__dark.svg`} loading="eager" theme="dark" alt="" className="c-nav_menu-link_img cc-v2" />
          <img src={`${CDN}/6977db19991e9ad566252b2a_navbar-comp-contact__light.svg`} loading="eager" theme="light" alt="" className="c-nav_menu-link_img cc-v2" />
          <div className="c-nav_menu-link_wrap">
            <div className="c-text-2">Contact Us</div>
          </div>
        </a>
      </div>
    </div>
  );
}
