"use client";

export interface AnimatedSubtitleProps {
  lines: string[];
}

const lineBlockStyle: React.CSSProperties = {
  position: "relative",
  display: "block",
  textAlign: "center",
  translate: "none",
  rotate: "none",
  scale: "none",
  filter: "none",
  opacity: 1,
  visibility: "inherit",
  transform: "translate(0px, 0%)",
};

export function AnimatedSubtitle({ lines }: AnimatedSubtitleProps) {
  return (
    <div className="c-title-wrapper">
      <div
        data-text-animation="1"
        className="c-title-6 cc-lowercase header"
        aria-label={lines.join(" ")}
        role="paragraph"
      >
        {lines.map((line: string, index: number) => (
          <div
            key={index}
            className="line"
            aria-hidden="true"
            style={lineBlockStyle}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
