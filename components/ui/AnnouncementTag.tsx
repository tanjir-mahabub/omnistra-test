"use client";

import { AnnouncementArrowIcon } from "./icons";

export interface AnnouncementTagProps {
  href?: string;
  text: string;
}

export function AnnouncementTag({ href = "#", text }: AnnouncementTagProps) {
  return (
    <div className="c-tag-wrapper cc-anouncement">
      <a href={href} className="c-tag-link w-inline-block">
        <div className="c-tag cc-anouncement">
          <div className="c-text-wrapper cc-anouncement">
            <div className="c-text-4 cc-text-weight-500 ondark-translucent-23">
              {text}
            </div>
          </div>
          <div className="c-tag-em w-embed">
            <AnnouncementArrowIcon />
          </div>
          <div
            style={{
              opacity: 0.858114,
              width: "101.87%",
              height: "124.738%",
              filter: "blur(14.3254px)",
              willChange: "filter, width, height, opacity",
            }}
            className="h-flicker_tag-7_bg"
          />
        </div>
      </a>
    </div>
  );
}
