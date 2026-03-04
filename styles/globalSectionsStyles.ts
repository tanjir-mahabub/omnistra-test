export const globalSectionsStyles = `
*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

.sc-page {
  width: 100%;
  min-height: 100vh;
  background: #eff3ff;
}

/* ========== Section: Integrations ========== */
.sc-section--integrations {
  position: relative;
  width: 100%;
  height: 115vh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  background: #eff4ff;
  overflow: hidden;
}

.sc-integrations__inner {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 100vh;
}

.sc-integrations__bg {
  position: absolute;
  max-width: 1440px;  
  margin: auto;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.sc-integrations__bg-img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center center;
}

/* Tablet & mobile: only mobile bg; desktop: only desktop bg */
.sc-integrations__bg-img--desktop {
  display: none !important;
}

.sc-integrations__bg-img--mobile {
  display: block !important;
}

@media (min-width: 1024px) {
  .sc-integrations__bg-img--desktop {
    display: block !important;
  }

  .sc-integrations__bg-img--mobile {
    display: none !important;
  }
}

.sc-integrations__line {
  position: absolute;
  top: 50%;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 5px;
  height: 400px;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
}

.sc-integrations__line svg {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 4px;
  height: 653px;
}

.sc-integrations__box {
  background: #08144f;
  width: 100%;
  height: 100px;
  position: relative;
  border-radius: 10px;
}

.sc-integrations__icons {
  position: absolute;
  top: 0;
  left: calc(50% - 600px);
  width: 1200px;
  height: 100%;
  z-index: 2;
  overflow: clip;
  pointer-events: none;
}

.sc-integrations__icon {
  position: absolute;
  width: 101px;
  height: 101px;
  border-radius: 12px;
  background: #fff;
  overflow: hidden;
  box-shadow: -22px 23px 46.6px rgba(1, 69, 242, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
}

.sc-integrations__icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sc-integrations__icon .sc-icon-inner {
  position: absolute;
  inset: 0;
}

.sc-integrations__icon .sc-icon-inner svg,
.sc-integrations__icon .sc-icon-inner img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* Icon positions (desktop 1200px layout) */
.sc-integrations__icon--1 { bottom: 410px; left: 190px; }
.sc-integrations__icon--2 { top: 184px; left: 614px; }
.sc-integrations__icon--3 { top: 164px; left: 939px; }
.sc-integrations__icon--4 { bottom: 130px; left: 50%; transform: translateX(-50%); }
.sc-integrations__icon--5 { bottom: 160px; left: 143px; box-shadow: 0 2.13px 41.46px rgba(1, 69, 242, 0.12); }
.sc-integrations__icon--6 { top: 360px; right: 170px; }
.sc-integrations__icon--7 { top: 260px; left: 408px; }
.sc-integrations__icon--8 { bottom: 195px; right: 128px; }
.sc-integrations__icon--9 { top: 207px; left: 29px; box-shadow: none; background: transparent; }
.sc-integrations__icon--10 { top: 350px; left: 115px; }

.sc-integrations__icon--9 .sc-icon-inner img { border-radius: 8px; }

.sc-integrations__domu-wrap {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  pointer-events: none;
}

.sc-integrations__domu-icon {
  position: sticky;
  top: 45%;
  width: 110px;
  height: 110px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
}

.sc-integrations__domu-icon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.sc-integrations__title-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 32px;
  width: 50%;
  max-width: 528px;
}

.sc-integrations__title {
  margin: 0;
  font-size: 54px;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1;
  text-align: center;
  color: rgb(8, 20, 79);
}

/* ========== Section: Dashboard ========== */
.sc-section--dashboard {
  position: relative;
  z-index: 20;
  width: 100%;
  min-height: min-content;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #08144f;
  overflow: visible;
  color: #fff;
}

.sc-dashboard__bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.sc-dashboard__bg video,
.sc-dashboard__bg img.sc-dashboard__bg-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

/* Tablet & mobile: only mobile image; desktop: never show mobile image */
.sc-dashboard__bg-video {
  display: none !important;
}

.sc-dashboard__bg-img--mobile {
  display: block !important;
}

/* Desktop only: show video (poster + video); hide mobile image */
@media (min-width: 1024px) {
  .sc-dashboard__bg-video {
    display: block !important;
  }

  .sc-dashboard__bg-img--mobile {
    display: none !important;
  }
}

/* Tablet & mobile: hide video completely */
@media (max-width: 1023.98px) {
  .sc-dashboard__bg-video {
    display: none !important;
  }
}

.sc-dashboard__gradient {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 72px;
  background: linear-gradient(#08144f 0%, transparent 100%);
  z-index: 1;
}

.sc-dashboard__content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1600px;
  min-height: 720px;
  margin: 0 auto;
  padding: 96px 60px 96px 80px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 72px;
  box-sizing: border-box;
}

.sc-dashboard__text-block {
  flex: 0 0 auto;
  width: 100%;
  max-width: 484px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
}

.sc-dashboard__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}

.sc-dashboard__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border: 1px solid rgba(255,255,255,0.7);
  border-radius: 4px;
  opacity: 0.7;
  font-size: 16px;
}

.sc-dashboard__badge span {
  font-size: inherit;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: #fff;
  text-transform: uppercase;
}

.sc-dashboard__heading {
  margin: 0;
  font-size: 54px;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1;
  text-align: left;
  color: #fff;
  max-width: 484px;
}

.sc-dashboard__desc {
  margin: 0;
  font-size: 16px;
  letter-spacing: -0.02em;
  line-height: 19px;
  color: rgba(255, 255, 255, 0.85);
  text-align: left;
  max-width: 440px;
}

.sc-dashboard__cta {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #0145f2;
  border: 1px solid rgb(1, 69, 242);
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  overflow: hidden;
  transition: color 0.1s ease;
}

.sc-dashboard__cta::before {
  content: '';
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  background: #fff;
  border-radius: 50%;
  z-index: 0;
  transition: right 0.3s ease, top 0.3s ease, transform 0.3s ease, width 0.3s ease, height 0.3s ease, border-radius 0.3s ease;
}

.sc-dashboard__cta:hover::before {
  right: 0;
  top: 0;
  transform: none;
  width: 100%;
  height: 100%;
  border-radius: 8px;
}

.sc-dashboard__cta .sc-cta-text-wrap {
  position: relative;
  display: inline-block;
  height: 1.2em;
  line-height: 1.2;
  overflow: hidden;
  z-index: 1;
  min-width: 0;
  isolation: isolate;
}

.sc-dashboard__cta .sc-cta-text-default,
.sc-dashboard__cta .sc-cta-text-hover {
  display: block;
  line-height: 1.2;
  white-space: nowrap;
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.sc-dashboard__cta .sc-cta-text-default {
  color: #fff;
  position: relative;
  z-index: 1;
}

.sc-dashboard__cta .sc-cta-text-hover {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  color: rgb(1, 69, 242);
  transform: translateY(100%);
  z-index: 0;
}

.sc-dashboard__cta:hover .sc-cta-text-default {
  transform: translateY(-100%);
  opacity: 0;
}

.sc-dashboard__cta:hover .sc-cta-text-hover {
  transform: translateY(0);
  z-index: 1;
}

.sc-dashboard__cta .sc-cta-icon {
  position: relative;
  z-index: 1;
  width: 18px;
  height: 18px;
  background: transparent;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sc-dashboard__cta .sc-cta-icon svg {
  width: 20px;
  height: 20px;
}

.sc-dashboard__mockup-wrap {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  align-self: stretch;
  margin-right: -40px;
}

.sc-dashboard__mockup-wrap img {
  max-height: 520px;
  width: auto;
  max-width: 62vw;
  object-fit: contain;
  object-position: center center;
  filter: drop-shadow(0 24px 48px rgba(0, 0, 0, 0.35));
}

/* SVG template container (hidden) */
#sc-svg-templates {
  position: absolute;
  overflow: hidden;
  bottom: 0;
  left: 0;
  width: 0;
  height: 0;
  z-index: 0;
  contain: strict;
}

/* Responsive: tablet */
@media (max-width: 1199.98px) {
  .sc-section--integrations {
    height: 680px;
  }

  .sc-integrations__inner {
    height: 680px;
  }

  .sc-integrations__icons {
    width: 800px;
    left: calc(50% - 400px);
  }

  .sc-integrations__line { height: 47%; }
}

/* Responsive: mobile */
@media (max-width: 809.98px) {
  .sc-section--integrations {
    height: 680px;
  }

  .sc-integrations__inner {
    height: 680px;
  }

  .sc-integrations__icons {
    width: 100%;
    left: 0;
    top: auto;
    bottom: 0;
    margin: auto;
  }

  .sc-integrations__icon {
    width: 50px;
    height: 50px;
    border-radius: 6px;
  }

  .sc-integrations__icon--1 { bottom: 204px; left: 120px; }
  .sc-integrations__icon--2 { top: 280px; left: 302px; }
  .sc-integrations__icon--3 { top: 182px; left: 260px; }
  .sc-integrations__icon--4 { bottom: 255px; left: 50%; }
  .sc-integrations__icon--5 { bottom: 265px; left: 60px; }
  .sc-integrations__icon--6 { top: 575px; right: 120px; }
  .sc-integrations__icon--7 { top: 265px; left: 185px; }
  .sc-integrations__icon--8 { bottom: 302px; right: 70px; }
  .sc-integrations__icon--9 { top: 286px; left: 76px; }
  .sc-integrations__icon--10 { top: 210px; left: 128px; }

  .sc-integrations__domu-icon { width: 55px; height: 55px; }

  .sc-integrations__title-wrap { width: 70%; }
  .sc-integrations__title { font-size: 32px; }

  .sc-dashboard__content {
    flex-direction: column;
    min-height: auto;
    padding: 48px 24px 56px;
    gap: 40px;
  }

  .sc-dashboard__text-block {
    max-width: 100%;
    align-items: center;
    gap: 24px;
  }

  .sc-dashboard__head { align-items: center; }

  .sc-dashboard__heading {
    text-align: center;
    font-size: 26px;
  }

  .sc-dashboard__desc { text-align: center; }

  .sc-dashboard__mockup-wrap {
    margin-right: 0;
    justify-content: center;
    min-height: 280px;
  }

  .sc-dashboard__mockup-wrap img {
    max-height: 280px;
    max-width: 100%;
  }
}
`