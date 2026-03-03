"use client";

import {
  AnnouncementTag,
  AnimatedSubtitle,
  SonarButton,
} from "@/components/ui";
import { HERO_DEFAULTS } from "@/constants";
import type { HeroProps } from "@/constants";
import { LottieHero } from "./LottieHero";

export function HeroHome({
  announcementText = HERO_DEFAULTS.announcementText,
  announcementHref = HERO_DEFAULTS.announcementHref,
  title = HERO_DEFAULTS.title,
  subtitleLines = [...(HERO_DEFAULTS.subtitleLines ?? [])],
  primaryButtonText = HERO_DEFAULTS.primaryButtonText,
  primaryButtonHref = HERO_DEFAULTS.primaryButtonHref,
  secondaryButtonText = HERO_DEFAULTS.secondaryButtonText,
  secondaryButtonHref = HERO_DEFAULTS.secondaryButtonHref,
}: HeroProps) {
  return (
    <main className="c-main">
      <section className="c-section cc-hero_home">
        <div className="c-container cc-hero-home">
          <div className="c-hero-home-wrapper">
            <div className="c-hero-home-container">
              <AnnouncementTag href={announcementHref} text={announcementText ?? ""} />

              <div className="c-title-wrapper">
                <h1 className="c-title-1 cc-align-center cc-home_mobile">
                  {title}
                </h1>
              </div>

              <div className="c-sub-container">
                <AnimatedSubtitle lines={subtitleLines} />

                <div className="c-button-wrapper" />

                <div
                  data-pageload="box"
                  className="c-section-builder_button-horizontal cc-mobile-stacked"
                  style={{
                    translate: "none",
                    rotate: "none",
                    scale: "none",
                    filter: "none",
                    opacity: 1,
                    visibility: "inherit",
                    transform: "translate(0px, 0%)",
                  }}
                >
                  <SonarButton
                    href={primaryButtonHref}
                    productColor="blue"
                    productSize="medium"
                  >
                    {primaryButtonText}
                  </SonarButton>

                  <SonarButton
                    href={secondaryButtonHref}
                    productColor="grey"
                    productSize="medium"
                  >
                    {secondaryButtonText}
                  </SonarButton>
                </div>
              </div>
            </div>
          </div>

          <LottieHero />
        </div>
      </section>
    </main>
  );
}
