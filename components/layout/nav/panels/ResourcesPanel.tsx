"use client";

import { panelWrapperStyle, CDN } from "./constants";

const searchIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 13 13" fill="none">
    <path d="M11.2812 10.9707L9.10625 8.7957M10.2812 5.9707C10.2812 8.17984 8.49039 9.9707 6.28125 9.9707C4.07211 9.9707 2.28125 8.17984 2.28125 5.9707C2.28125 3.76156 4.07211 1.9707 6.28125 1.9707C8.49039 1.9707 10.2812 3.76156 10.2812 5.9707Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ResourcesPanel() {
  return (
    <div className="c-nav_menu-wrapper" style={panelWrapperStyle}>
      <a resource-link="article" href="#" className="c-nav_menu-link w-inline-block">
        <img theme="dark" loading="eager" alt="" src={`${CDN}/6977d93f17452615d68d488c_navbar-res-blog__dark.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <img theme="light" loading="eager" alt="" src={`${CDN}/6977d9455349e5efba5c6db3_navbar-res-blog__light.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <div className="c-text-2">Blog</div>
      </a>
      <a resource-link="report" href="#" className="c-nav_menu-link w-inline-block">
        <img theme="dark" loading="eager" alt="" src={`${CDN}/6977d93fb04ddaa747517b00_navbar-res-reports__dark.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <img theme="light" loading="eager" alt="" src={`${CDN}/6977d945801761bab64e0d91_navbar-res-reports__light.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <div className="c-text-2">Reports</div>
      </a>
      <a resource-link="podcast" href="#" className="c-nav_menu-link w-inline-block">
        <img theme="dark" loading="eager" alt="" src={`${CDN}/6977d93f6287067ad5644d7f_navbar-res-podcast__dark.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <img theme="light" loading="eager" alt="" src={`${CDN}/6977d94579e5be42ed479e6c_navbar-res-podcast__light.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <div className="c-text-2">Podcast</div>
      </a>
      <a resource-link="webinar" href="#" className="c-nav_menu-link cc-col w-inline-block">
        <img theme="dark" loading="eager" alt="" src={`${CDN}/6977d93fb7f11cfde82b88aa_navbar-res-webinars__dark.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <img theme="light" loading="eager" alt="" src={`${CDN}/6977d9459fe7abf47c942607_navbar-res-webinars__light.svg`} className="c-nav_menu-link_img cc-resources-v2" />
        <div className="c-text-2">Webinars</div>
      </a>
      <div className="c-nav_menu-col cc-col">
        <a href="#" className="c-nav_menu-link cc-roi w-inline-block">
          <div className="c-text-2">ROI Calculator</div>
          <div className="c-roi_calc-nav">
            <div className="c-nav_roi-field">
              <div className="c-roi_field_num"><div>1,020</div></div>
              <div>HOURS</div>
            </div>
            <div className="c-nav_roi-field">
              <div className="c-roi_field_num"><div>$7,500</div></div>
              <div>USD</div>
            </div>
          </div>
        </a>
        <a href="#" className="c-nav_menu-link cc-roi cc-reason w-inline-block">
          <div className="c-text-2">Reason Codes</div>
          <div className="c-roi_calc-nav">
            <div className="c-nav_roi-field cc-code">
              <div>Enter Code: &nbsp;<span className="c-roi_field_num">12.7</span></div>
              <div className="c-roi-field_icon w-embed">{searchIcon}</div>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
