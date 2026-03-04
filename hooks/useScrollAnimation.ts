"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

function getCenter(el: Element) {
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

const SCRUB_DISTANCE = 1600
const PHASE2_START = 1.1

export default function useScrollAnimation() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    gsap.config({ nullTargetWarn: false })

    const section = document.getElementById("integrations")
    const dashboardSection = document.getElementById("dashboard")
    const domuIcon = document.querySelector(".sc-integrations__domu-icon")
    const icons = document.querySelectorAll(".sc-integrations__icon")
    const titleWrap = document.querySelector(".sc-integrations__title-wrap")
    const title = document.querySelector(".sc-integrations__title")
    const bgImgs = document.querySelectorAll(".sc-integrations__bg-img")
    const line = document.querySelector(".sc-integrations__line")
    const box = document.querySelector(".sc-integrations__box")
    const dashboardContent = document.querySelector(".sc-dashboard__content")
    const dashboardLaptop = document.querySelector(".sc-dashboard__mockup-wrap")

    if (!section || !domuIcon || !icons.length || !title || !line) return

    gsap.set([domuIcon, line], { opacity: 0 })
    if (box) gsap.set(box, { width: 0, height: 0, opacity: 0, overflow: "hidden" })
    // Dashboard starts hidden; ScrollTrigger will fade in when in view
    if (dashboardSection) gsap.set(dashboardSection, { opacity: 0, backgroundColor: "rgba(8,20,79,0)" })
    if (dashboardContent) gsap.set(dashboardContent, { opacity: 0 })
    if (dashboardLaptop) gsap.set(dashboardLaptop, { opacity: 0 })

    // Icons will move towards the visual center of the integrations section
    const targetCenter = getCenter(section)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: `+=${SCRUB_DISTANCE}`,
        scrub: 1,
        pin: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    icons.forEach((icon) => {
      const iconCenter = getCenter(icon)
      tl.to(
        icon,
        {
          x: targetCenter.x - iconCenter.x,
          y: targetCenter.y - iconCenter.y,
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      )
    })
    tl.to(icons, { opacity: 0, duration: 0.15, ease: "power2.inOut" }, 0.8)

    const titleBgTargets = [titleWrap, title, ...Array.from(bgImgs)]
    tl.to(titleBgTargets, { opacity: 0, duration: 0.16, ease: "power2.inOut" }, 0.81)
    tl.to([domuIcon, line], { opacity: 1, duration: 0.15, ease: "power2.inOut" }, 0.85)

    if (box) {
      tl.set(box, {
        opacity: 1,
        visibility: "visible",
        width: "100%",
        height: 0,
        scaleX: 0,
        y: -350,
        zIndex: 50,
        transformOrigin: "50% 50%",
        overflow: "hidden",
      }, 0.3)
      tl.to(box, {
        scaleX: 1,
        height: 120,
        y: 20,
        zIndex: 0,
        duration: 0.3,
        ease: "power2.out",
      }, 1.1)
    }

    tl.to(line, {
      scaleY: 0,
      transformOrigin: "bottom bottom",
      duration: 0.2,
      ease: "power2.inOut",
    }, 1.3)

    tl.to(domuIcon, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 1.1)

    const totalDur = tl.duration()
    const pinDistance = totalDur > 0 ? Math.round(SCRUB_DISTANCE * (PHASE2_START / totalDur)) : 0
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${pinDistance}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    })

    // Dashboard: fade in when section enters viewport (start: top hits bottom of viewport → end: top at 25%)
    let removeDashboardRefresh: (() => void) | undefined
    if (dashboardSection) {
      const dashSt = ScrollTrigger.create({
        trigger: dashboardSection,
        start: "top bottom",
        end: "top 25%",
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress
          gsap.set(dashboardSection, {
            opacity: p,
            backgroundColor: `rgba(8, 20, 79, ${p})`,
          })
          if (dashboardContent) gsap.set(dashboardContent, { opacity: p })
          if (dashboardLaptop) gsap.set(dashboardLaptop, { opacity: p })
        },
      })
      const applyDashboardProgress = () => {
        const p = dashSt.progress
        gsap.set(dashboardSection!, {
          opacity: p,
          backgroundColor: p >= 1 ? "#08144f" : `rgba(8, 20, 79, ${p})`,
        })
        if (dashboardContent) gsap.set(dashboardContent, { opacity: p })
        if (dashboardLaptop) gsap.set(dashboardLaptop, { opacity: p })
      }
      ScrollTrigger.addEventListener("refresh", applyDashboardProgress)
      removeDashboardRefresh = () => ScrollTrigger.removeEventListener("refresh", applyDashboardProgress)
      setTimeout(() => {
        ScrollTrigger.refresh()
        applyDashboardProgress()
      }, 150)
    }

    window.addEventListener("load", () => setTimeout(ScrollTrigger.refresh, 100))

    return () => {
      removeDashboardRefresh?.()
      ScrollTrigger.getAll().forEach((st) => st.kill(true))
      tl.kill()
      window.removeEventListener("load", () => setTimeout(ScrollTrigger.refresh, 100))
    }
  }, [])
}
