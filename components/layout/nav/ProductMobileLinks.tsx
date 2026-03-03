"use client";

/**
 * Mobile-only product links shown when "Product" nav item is expanded.
 * Rendered inside NavDropdownLink children (c-nav_mobile-links-wrapper).
 */
export function ProductMobileLinks() {
  const baseImg = "https://cdn.prod.website-files.com/66eafaec075d9e2e60131e26";
  return (
    <>
      <a href="#" className="c-nav_menu-link cc-mobile w-inline-block">
        <img
          loading="eager"
          src={`${baseImg}/68a762d2900b1d7157a162f8_navbar-img-product__prevent.png`}
          alt="Abstract radial network pattern with blue geometric shapes connected by thin lines on a black background."
          className="c-nav_menu-link_img cc-mobile cc-prevent"
        />
        <div className="c-nav_menu-link_title-wrapper">
          <div className="c-text-2">Prevent</div>
          <div product-size="small" product-color="grey" className="c-nav-tag style-white">
            <div className="c-text-wr">
              <p className="c-button-display-medium cc-normal">NEW</p>
            </div>
          </div>
        </div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">
            Stop friendly fraud, block digital shoplifters &amp; prevent the next chargeback before it happens.
          </div>
        </div>
      </a>
      <a href="#" className="c-nav_menu-link cc-mobile w-inline-block">
        <img loading="eager" src={`${baseImg}/66f712b3ab9e96e5f7780c5d_graph.svg`} alt="" className="c-nav_menu-link_img cc-mobile" />
        <div className="c-text-2">Automation</div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">Fully automated chargeback recovery with 4x ROI guarantee.</div>
        </div>
      </a>
      <a href="#" className="c-nav_menu-link cc-mobile w-inline-block">
        <img loading="eager" src={`${baseImg}/66f713634c614a8da17fb197_alerts-illustration.svg`} alt="" className="c-nav_menu-link_img cc-mobile" />
        <div className="c-text-2">Alerts</div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">Prevent 90% of chargebacks before they happen, powered by Visa and Mastercard.</div>
        </div>
      </a>
      <a href="#" className="c-nav_menu-link cc-mobile w-inline-block">
        <img
          sizes="(max-width: 767px) 100vw, 750px"
          srcSet={`${baseImg}/66f7139a8088837abfafcf24_graph-p-500.png 500w, ${baseImg}/66f7139a8088837abfafcf24_graph.avif 750w`}
          alt="Blue wireframe sphere with horizontal and vertical curved lines extending outward on a black background."
          src={`${baseImg}/66f7139a8088837abfafcf24_graph.avif`}
          loading="eager"
          className="c-nav_menu-link_img cc-mobile"
        />
        <div className="c-nav_menu-link_title-wrapper">
          <div className="c-text-2">Insights</div>
          <div product-size="small" product-color="grey" className="c-nav-tag">
            <div className="c-text-wr cc-tag">
              <p className="c-button-display-medium cc-normal">FREE</p>
            </div>
          </div>
        </div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">Get a bird&apos;s-eye view into your payments and chargebacks, all in a single, powerful dashboard.</div>
        </div>
      </a>
      <a href="#" className="c-nav_menu-link cc-mobile w-inline-block">
        <img
          sizes="(max-width: 1116px) 100vw, 1116px"
          srcSet={`${baseImg}/6849a7a7dab00bd7c4306d47_1f6e358fe622d19ed044a625a0827920_navbar-image__connect-p-500.png 500w, ${baseImg}/6849a7a7dab00bd7c4306d47_1f6e358fe622d19ed044a625a0827920_navbar-image__connect.png 1116w`}
          alt="Abstract digital graphic featuring concentric rounded square outlines with small blue diamond highlights and two overlapping rounded squares in the center."
          src={`${baseImg}/6849a7a7dab00bd7c4306d47_1f6e358fe622d19ed044a625a0827920_navbar-image__connect.png`}
          loading="eager"
          className="c-nav_menu-link_img cc-mobile cc-connect"
        />
        <div className="c-nav_menu-link_title-wrapper">
          <div className="c-text-2">Connect</div>
          <div product-size="small" product-color="grey" className="c-nav-tag">
            <div className="c-text-wr cc-tag">
              <p className="c-button-display-medium cc-normal">FOR PLATFORMS</p>
            </div>
          </div>
        </div>
        <div className="c-nav_menu-link_text-wrapper">
          <div className="c-text-3">Integrate Chargeflow into your platform, either via Embedding, Whitelabel or API.</div>
        </div>
      </a>
    </>
  );
}
