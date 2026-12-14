import type { ReactNode } from "react";

/** H2 + optional sub line, each revealed on scroll (desktop). */
export function SectionHeading({ title, sub, dark = false, center = false }: { title: ReactNode; sub?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      <h2 className="h2 rise" style={{ animationDelay: ".08s", color: dark ? "#fff" : undefined }}>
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

/** Compact phone heading: 22px title. */
export function MobileHeading({ title, dark = false }: { title: ReactNode; dark?: boolean }) {
  return (
    <div>
      <h2 className={`text-[22px] font-bold leading-[1.3] ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
    </div>
  );
}
