"use client";

import { SonarButton } from "@/components/ui";

export type NavCTAVariant = "mobile" | "desktop" | "schedule";

export interface NavCTAButtonsProps {
  variant: NavCTAVariant;
  /** Optional inline style for wrapper (GSAP may control visibility) */
  style?: React.CSSProperties;
}

const sharedButtonProps = { productSize: "small" as const, noWrapper: true };

/**
 * Sign in, sign up, and optionally schedule a demo. Variant controls wrapper classes and visibility.
 */
export function NavCTAButtons({ variant, style }: NavCTAButtonsProps) {
  const isMobile = variant === "mobile";
  const isSchedule = variant === "schedule";

  const wrapperClass = [
    "c-nav_buttons-wrapper",
    "cc-nav",
    isMobile && "cc-mobile cc-h",
    isSchedule && "c-nav_buttons-schedule_on_scroll",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <div className={isMobile ? "c-nav_sign-in cc-h" : "c-nav_sign-in"}>
        <SonarButton href="#" productColor="black" {...sharedButtonProps}>
          sign in
        </SonarButton>
      </div>
      {!isSchedule && (
        <SonarButton href="#" productColor="blue" {...sharedButtonProps}>
          sign up
        </SonarButton>
      )}
      {isSchedule && (
        <SonarButton href="#" productColor="blue" {...sharedButtonProps}>
          schedule a demo
        </SonarButton>
      )}
    </>
  );

  if (variant === "desktop") {
    return (
      <div className="c-nav_buttons-switch" style={style}>
        <div className="c-nav_buttons-wrapper cc-nav">{content}</div>
      </div>
    );
  }

  if (variant === "schedule") {
    return (
      <div className="c-nav_buttons-schedule_on_scroll" style={style}>
        <div className="c-nav_sign-in">
          <SonarButton href="#" productColor="black" {...sharedButtonProps}>sign in</SonarButton>
        </div>
        <SonarButton href="#" productColor="blue" {...sharedButtonProps}>schedule a demo</SonarButton>
      </div>
    );
  }

  return <div className={wrapperClass}>{content}</div>;
}
