"use client"

import { useEffect, useRef, useState } from "react"

const dashboardMobileBg = "/assets/dashboard_mobile_bg.png"
const dashboardDesktopBg = "/assets/dashboard_desktop_bg.png"
const dashboardVideo = "/assets/dashboard_bg_video.mp4"
const laptop = "/assets/laptop.png"

const DESKTOP_MIN = 1024

export default function DashboardSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const mobileImgRef = useRef<HTMLImageElement>(null)
  const [mobileImgSrc, setMobileImgSrc] = useState<string | undefined>(undefined)

  useEffect(() => {
    const video = videoRef.current
    const mobileImg = mobileImgRef.current
    if (!video || !mobileImg) return

    function setDashboardBg() {
      const v = videoRef.current
      const m = mobileImgRef.current
      if (!v || !m) return
      const isDesktop = window.innerWidth >= DESKTOP_MIN
      if (isDesktop) {
        if (!v.querySelector("source")) {
          const s = document.createElement("source")
          s.src = dashboardVideo
          s.type = "video/mp4"
          v.appendChild(s)
          v.load()
          v.play().catch(() => {})
        }
        setMobileImgSrc(undefined)
      } else {
        const source = v.querySelector("source")
        if (source) {
          v.pause()
          v.removeChild(source)
          v.load()
        }
        setMobileImgSrc(dashboardMobileBg)
      }
    }

    setDashboardBg()
    window.addEventListener("resize", setDashboardBg)
    return () => window.removeEventListener("resize", setDashboardBg)
  }, [])

  return (
    <section className="sc-section--dashboard" id="dashboard">

      <div className="sc-dashboard__bg">

        <video
          ref={videoRef}
          className="sc-dashboard__bg-video"
          autoPlay
          muted
          loop
          playsInline
          poster={dashboardDesktopBg}
          aria-hidden="true"
        />

        <img
          ref={mobileImgRef}
          className="sc-dashboard__bg-img sc-dashboard__bg-img--mobile"
          src={mobileImgSrc}
          data-src={dashboardMobileBg}
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="auto"
        />

      </div>

      <div className="sc-dashboard__gradient" />

      <div className="sc-dashboard__content">

        <div className="sc-dashboard__text-block">
          <div className="sc-dashboard__head">
            <div className="sc-dashboard__badge"><span>Dashboard</span></div>
            <h2 className="sc-dashboard__heading">
              Your Mission Control for End-To-End Servicing
            </h2>
          </div>

          <p className="sc-dashboard__desc">
            A centralized command center for high-stakes recovery.
            Track performance and agent activity in real-time with a
            continuous data stream designed for rapid, informed
            decision-making.
          </p>

          <a
            className="sc-dashboard__cta"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sc-cta-text-wrap">
              <span className="sc-cta-text-default">Start a Pilot</span>
              <span className="sc-cta-text-hover">Start a Pilot</span>
            </span>
            <span className="sc-cta-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5.727 11.06 L 8.78 8 L 5.727 4.94 L 6.667 4 L 10.667 8 L 6.667 12 Z" fill="#0145F2" />
              </svg>
            </span>
          </a>
        </div>

        <div className="sc-dashboard__mockup-wrap">
          <img src={laptop} alt="Dashboard mockup" loading="lazy" decoding="auto" />
        </div>

      </div>

    </section>
  )
}