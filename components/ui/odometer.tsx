"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Rolling-digit counter. Digits spin into place the first time the
 * element (or the `watch` element) scrolls into view.
 */
export function Odometer({ value, base = 0, className = "" }: { value: string; base?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          t = setTimeout(() => setOn(true), 150);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  let di = 0;
  return (
    <span ref={ref} className={`odo ${className}`} aria-label={value}>
      {value.split("").map((ch, k) => {
        if (/[0-9]/.test(ch)) {
          const delay = `${(base + di++ * 0.09).toFixed(2)}s`;
          return (
            <span key={k} className="odo-d" aria-hidden="true">
              <span className="odo-col" style={{ transform: `translateY(${on ? -Number(ch) * 10 : 0}%)`, transitionDelay: delay }}>
                {DIGITS.map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </span>
            </span>
          );
        }
        return (
          <span key={k} aria-hidden="true">
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </span>
  );
}
