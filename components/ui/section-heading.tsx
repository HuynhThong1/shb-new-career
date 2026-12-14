import type { ReactNode } from "react";

/** Eyebrow + H2 + optional sub line, each revealed on scroll (desktop). */
export function SectionHeading({ eyebrow, title, sub, dark = false, center = false }: { eyebrow?: string; title: ReactNode; sub?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      {eyebrow && (
        <div className={`eyebrow rise ${center ? "justify-center" : ""}`} style={dark ? { color: "#FFB880" } : undefined}>
          {eyebrow}
        </div>
      )}
      <h2 className={`h2 rise ${eyebrow ? "" : "!mt-0"}`} style={{ animationDelay: ".08s", color: dark ? "#fff" : undefined }}>
        {title}
      </h2>
      {sub && (
        <p className="sub rise" style={{ animationDelay: ".14s", color: dark ? "#C9CAE6" : undefined }}>
          {sub}
        </p>
      )}
    </div>
  );
}

/** Compact phone heading: "— EYEBROW" + 22px title. */
export function MobileHeading({ eyebrow, title, dark = false }: { eyebrow?: string; title: ReactNode; dark?: boolean }) {
  return (
    <div>
      {eyebrow && <div className={`text-[11px] font-bold tracking-[.8px] ${dark ? "text-peach" : "text-orange-ink"}`}>— {eyebrow}</div>}
      <h2 className={`${eyebrow ? "mt-1" : ""} text-[22px] font-bold leading-[1.3] ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
    </div>
  );
}
