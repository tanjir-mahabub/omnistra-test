"use client";

const BURGER_SVG_STYLE = `#eJbk6fcGvjz2_to { transform: translate(16.5px,1.000001px); transition: transform .8s cubic-bezier(0.77,0,0.18,1); } .w--open #eJbk6fcGvjz2_to { transform: translate(14.303301px, 1.696699px); } #eJbk6fcGvjz2_tr { transform: rotate(0deg); transition: transform .8s cubic-bezier(0.77,0,0.18,1); } .w--open #eJbk6fcGvjz2_tr { transform: rotate(-45deg); } #eJbk6fcGvjz3_tr { transform: translate(9px,7px) rotate(0deg); transition: transform .8s cubic-bezier(0.77,0,0.18,1); } .w--open #eJbk6fcGvjz3_tr { transform: translate(9px,7px) rotate(45deg); } #eJbk6fcGvjz4_to { transform: translate(16.50054px,13px); transition: transform .8s cubic-bezier(0.77,0,0.18,1); } .w--open #eJbk6fcGvjz4_to { transform: translate(14.303683px,12.303683px) } #eJbk6fcGvjz4_tr { transform: rotate(0deg); transition: transform .8s cubic-bezier(0.77,0,0.18,1); } .w--open #eJbk6fcGvjz4_tr { transform: rotate(45deg); }`;

/** Hamburger button for mobile menu. Preserves [nav-menu-btn] for GSAP. */
export function NavBurgerButton() {
  return (
    <div
      nav-menu-btn=""
      className="c-nav_menu-btn w-nav-button"
      style={{ WebkitUserSelect: "text" }}
      aria-label="menu"
      role="button"
      tabIndex={0}
      aria-controls="nav-overlay"
      aria-haspopup="menu"
      aria-expanded={false}
    >
      <div className="c-nav_menu-burger-icon w-embed">
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          id="eJbk6fcGvjz1"
          viewBox="0 0 18 14"
          shapeRendering="geometricPrecision"
          textRendering="geometricPrecision"
          data-project-id="1ffb48eb6b2a41e7ab3051ed1f463e72"
        >
          <style dangerouslySetInnerHTML={{ __html: BURGER_SVG_STYLE }} />
          <g id="eJbk6fcGvjz2_to" transform="translate(16.5,1.000001)">
            <g id="eJbk6fcGvjz2_tr" transform="rotate(0)">
              <path d="M1.5,1h15" transform="translate(-16.5,-1)" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
          <g id="eJbk6fcGvjz3_tr" transform="translate(9,7) rotate(0)">
            <path d="M1.5,7h15" transform="translate(-9,-7)" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g id="eJbk6fcGvjz4_to" transform="translate(16.50054,13)">
            <g id="eJbk6fcGvjz4_tr" transform="rotate(0)">
              <path d="M1.5,13h15" transform="translate(-16.50054,-13)" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
