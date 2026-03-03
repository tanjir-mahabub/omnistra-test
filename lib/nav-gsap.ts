"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function observeClassToggle(
  element: Element | null,
  className: string,
  callback: (contains: boolean) => void
): void {
  if (!element) return;
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes" && mutation.attributeName === "class") {
        callback(element.classList.contains(className));
      }
    }
  });
  observer.observe(element, { attributes: true });
}

/**
 * Initialize GSAP + ScrollTrigger nav behavior (scroll style, dropdowns, mobile menu, section theme).
 * Call once after the nav is in the DOM. Returns a cleanup function.
 */
export function initNav(): () => void {
  const nav = document.querySelector<HTMLElement>("[nav]");
  if (!nav) return () => {};

  const matchMedia = gsap.matchMedia();
  const navMenus = document.querySelector<HTMLElement>("[nav-menus]");
  const menuPanels = navMenus ? Array.from(navMenus.querySelectorAll<HTMLElement>(":scope > *")) : [];
  const dropdownLinks = document.querySelectorAll<HTMLElement>("[nav-menu] [nav-dropdown-link]");
  const fullBlur = document.querySelector<HTMLElement>("[nav-full-blur]");
  const noDropdownLinks = document.querySelectorAll<HTMLElement>("[no-dropdown]");

  // ---------- Desktop (min-width: 768px) ----------
  const desktopCtx = matchMedia.add("(min-width: 768px)", () => {
      const scrollTimeline = gsap.timeline({
        paused: true,
        defaults: { duration: 0.5, ease: "power3.inOut" },
      });
      const isLight = nav.getAttribute("nav-theme") === "light";

      gsap.set(nav, { clearProps: true });
      scrollTimeline.to(
        nav,
        {
          width: "100%",
          maxWidth: "72.75em",
          padding: "0.5em 0.625em",
          top: "0.5em",
          borderRadius: "6.25em",
          background: isLight ? "rgba(255, 255, 255, 0.40)" : "rgba(0, 0, 0, 0.40)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255,255,255, 0.05)",
        },
        0
      );
      scrollTimeline.to("[nav-container]", { padding: 0 }, 0);
      scrollTimeline.to(
        "[nav-menu]",
        { backdropFilter: "none", background: "rgba(255, 255, 255, 0.0)" },
        0
      );
      scrollTimeline.to("[logo-text]", { opacity: 0 }, 0);

      const st = ScrollTrigger.create({
        trigger: "body",
        start: "100px top",
        toggleActions: "play none none reverse",
        animation: scrollTimeline,
        markers: false,
        onLeaveBack: () => nav.querySelector("[nav-menu]")?.removeAttribute("border-off"),
        onEnter: () => nav.querySelector("[nav-menu]")?.setAttribute("border-off", "1"),
      });

      let activeDropdownIndex: number | null = null;
      const openDropdownHandlers: (() => void)[] = [];

      function closeDropdown(): void {
        if (window.scrollY < 100) scrollTimeline.reverse();
        if (navMenus)
          gsap.to(navMenus, {
            display: "none",
            height: "0em",
            duration: 0.5,
            ease: "power3.inOut",
          });
        if (menuPanels.length)
          gsap.to(menuPanels, { opacity: 0, display: "none", duration: 0.3, ease: "ease" });
        gsap.to(nav, { borderRadius: "1em" });
        if (fullBlur)
          gsap.to(fullBlur, { opacity: 0, display: "none", duration: 0.3, ease: "ease" });
        fullBlur?.removeEventListener("mouseenter", closeDropdown);
        activeDropdownIndex = null;
      }

      noDropdownLinks.forEach((link) => {
        const onEnter = () => {
          activeDropdownIndex = null;
          closeDropdown();
        };
        link.addEventListener("mouseenter", onEnter);
      });

      dropdownLinks.forEach((link, index) => {
        const openThis = () => {
          const panel = menuPanels[index];
          if (!panel) return;
          if (window.scrollY < 100) scrollTimeline.play();
          if (activeDropdownIndex !== null && activeDropdownIndex >= 0 && menuPanels[activeDropdownIndex]) {
            gsap.set(menuPanels[activeDropdownIndex], {
              opacity: 0,
              display: "none",
              overwrite: true,
            });
          }
          fullBlur?.addEventListener("mouseenter", closeDropdown);
          if (fullBlur)
            gsap.to(fullBlur, { opacity: 1, display: "block", duration: 0.3, ease: "ease" });
          if (navMenus)
            gsap.to(navMenus, {
              display: "block",
              opacity: 1,
              height: "19.625em",
              duration: 0.5,
              ease: "power3.inOut",
            });
          gsap.to(panel, {
            opacity: 1,
            display: "flex",
            duration: 0.3,
            ease: "ease",
            overwrite: true,
          });
          gsap.to(nav, { borderRadius: "1em" });
          activeDropdownIndex = index;
        };
        openDropdownHandlers[index] = openThis;
        link.addEventListener("mouseenter", openThis);
      });

      return () => {
        st.kill();
        dropdownLinks.forEach((link, index) => {
          link.removeEventListener("mouseenter", openDropdownHandlers[index]);
        });
      };
    });

  // ---------- Mobile (max-width: 768px) ----------
  const mobileCtx = matchMedia.add("(max-width: 768px)", () => {
      const menuBtn = document.querySelector<HTMLElement>("[nav-menu-btn]");
      const navMenuEl = nav.querySelector<HTMLElement>("[nav-menu]");
      let scrollTimelineMobile: gsap.core.Timeline | null = null;

      const onMenuBtnClick = () => menuBtn?.classList.toggle("w--open");
      if (menuBtn) menuBtn.addEventListener("click", onMenuBtnClick);

      observeClassToggle(menuBtn, "w--open", (isOpen) => {
        if (window.scrollY < 100 && scrollTimelineMobile) scrollTimelineMobile.play();
        if (!navMenuEl) return;

        if (isOpen) {
          gsap.set(navMenuEl, {
            display: "flex",
            height: 0,
            opacity: 0,
            overflow: "hidden",
          });
          gsap.to(navMenuEl, {
            height: "auto",
            opacity: 1,
            duration: 0.35,
            ease: "power3.inOut",
            onComplete: () => {
              gsap.set(navMenuEl, { clearProps: "height,overflow" });
            },
          });
          if (fullBlur)
            gsap.to(fullBlur, {
              opacity: 1,
              display: "block",
              duration: 0.3,
              ease: "ease",
            });
        } else {
          gsap.to(navMenuEl, {
            height: 0,
            opacity: 0,
            duration: 0.35,
            ease: "power3.inOut",
            onComplete: () => {
              gsap.set(navMenuEl, {
                display: "none",
                clearProps: "height,overflow",
              });
            },
          });
          if (fullBlur)
            gsap.to(fullBlur, {
              opacity: 0,
              display: "none",
              duration: 0.3,
              ease: "ease",
            });
        }
      });

      scrollTimelineMobile = gsap.timeline({
        paused: true,
        defaults: { duration: 0.5, ease: "power3.inOut" },
      });
      const isLight = nav.getAttribute("nav-theme") === "light";
      scrollTimelineMobile.to(
        nav,
        {
          width: "calc(100vw - 2.5em)",
          padding: "0.5em 0em",
          top: "0.5em",
          borderRadius: "0.625em",
          background: isLight ? "rgba(255, 255, 255, 0.40)" : "rgba(0, 0, 0, 0.40)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255,255,255, 0.05)",
        },
        0
      );
      scrollTimelineMobile.to(
        "[nav-menu]",
        { backdropFilter: "none", background: "rgba(255, 255, 255, 0.0)" },
        0
      );
      scrollTimelineMobile.to("[logo-text]", { opacity: 0 }, 0);
      const stMobile = ScrollTrigger.create({
        trigger: "body",
        start: "100px top",
        toggleActions: "play none none reverse",
        animation: scrollTimelineMobile,
        markers: false,
        onLeaveBack: () => nav.querySelector("[nav-menu]")?.removeAttribute("border-off"),
        onEnter: () => nav.querySelector("[nav-menu]")?.setAttribute("border-off", "1"),
      });

      let openMobileIndex: number | undefined;
      const mobileClickHandlers: (() => void)[] = [];

      dropdownLinks.forEach((link, index) => {
        const arrow = link.querySelector<HTMLElement>(".c-nav-link_arrow");
        const mobilePanel = link.querySelector<HTMLElement>(".c-nav_mobile-links-wrapper");
        const tween = gsap.timeline({ paused: true });
        if (arrow) tween.to(arrow, { rotate: "180deg", duration: 0.5, ease: "ease" }, 0);
        if (mobilePanel)
          tween.fromTo(
            mobilePanel,
            { display: "grid", overflow: "hidden", gridTemplateRows: "0fr" },
            { paddingTop: "1.5em", gridTemplateRows: "1fr", duration: 0.5, ease: "power3.inOut" },
            0
          );

        const toggle = () => {
          if (typeof openMobileIndex === "number" && openMobileIndex !== index) {
            dropdownLinks[openMobileIndex].click();
          }
          if (link.hasAttribute("mobile-open")) {
            tween.reverse();
            link.removeAttribute("mobile-open");
            openMobileIndex = undefined;
          } else {
            tween.play();
            link.setAttribute("mobile-open", "1");
            openMobileIndex = index;
          }
        };
        mobileClickHandlers[index] = toggle;
        link.addEventListener("click", toggle);
      });

      return () => {
        stMobile.kill();
        if (menuBtn) menuBtn.removeEventListener("click", onMenuBtnClick);
        dropdownLinks.forEach((link, index) => {
          link.removeEventListener("click", mobileClickHandlers[index]);
        });
      };
    });

  // ---------- Section theme: switch nav theme by section ----------
  const setNavTheme = (theme: string) => {
    const parent = nav.parentElement;
    if (parent) parent.setAttribute("nav-theme", theme);
  };

  const sectionTriggers: ScrollTrigger[] = [];
  gsap.utils.toArray<HTMLElement>('[section-theme="light"]').forEach((section: HTMLElement) => {
    const st = ScrollTrigger.create({
      trigger: section,
      start: "-5px top",
      end: "bottom-=5px top",
      onEnter: () => setNavTheme("light"),
      onEnterBack: () => setNavTheme("light"),
      onLeave: () => setNavTheme("dark"),
      onLeaveBack: () => setNavTheme("dark"),
    });
    sectionTriggers.push(st);
  });

  const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 2000);

  return () => {
    desktopCtx.revert();
    mobileCtx.revert();
    sectionTriggers.forEach((st) => st.kill());
    window.clearTimeout(refreshTimer);
  };
}
