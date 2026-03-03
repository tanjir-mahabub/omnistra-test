"use client";

import { useLottie } from "@/hooks";
import { LOTTIE_HERO_PATH } from "@/constants";

export function LottieHero() {
  const containerRef = useLottie({
    path: LOTTIE_HERO_PATH,
    loop: true,
    autoplay: true,
    preserveAspectRatio: "xMidYMid slice",
  });

  return (
    <div className="c-lottie-hero-wrapper">
      <div ref={containerRef} className="c-lottie-hero" style={{ opacity: 1 }} />
    </div>
  );
}
