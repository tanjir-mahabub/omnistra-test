import type { HeroProps } from "@/types";

export const HERO_DEFAULTS: Readonly<HeroProps> = {
  announcementText:
    "STARTUPS GET UP TO 70% OFF - check out our ACCELERATOR PROGRAM",
  announcementHref: "#",
  title: "the AI Chargeback Platform.",
  subtitleLines: [
    "Reduce your dispute rate by 90% and maximize chargeback",
    "recovery, on autopilot.",
  ],
  primaryButtonText: "Get started now",
  primaryButtonHref: "#",
  secondaryButtonText: "Schedule a demo",
  secondaryButtonHref: "#",
};

export type { HeroProps } from "@/types";
