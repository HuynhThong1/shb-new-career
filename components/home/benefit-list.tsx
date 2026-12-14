"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/ui/icons";

type Benefit = { icon: IconName; t: string; d: string };

const CYCLE_MS = 2600;

/**
 * Desktop benefit rows. The orange icon tile "walks" down the list on its own;
 * hovering a row (mouse only) pauses the walk and lights that row instead.
 * The walk only runs while the list is on screen and is off for
 * `prefers-reduced-motion`.
 */
export function BenefitList({ items }: { items: Benefit[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % items.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [paused, inView, items.length]);

  return (
    <div ref={ref} className="mt-6">
      {items.map((b, i) => (
        <div
          key={b.t}
          className="benefit rise"
          data-active={inView && active === i}
          style={{ animationDelay: `${0.1 + i * 0.08}s` }}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            setActive(i);
            setPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setPaused(false);
          }}
        >
          <span className="benefit-ico size-[46px] rounded-xl">
            <Icon name={b.icon} size={20} strokeWidth={1.9} />
          </span>
          <div>
            <div className="text-[17px] font-semibold">{b.t}</div>
            <div className="mt-0.5 text-sm text-lavender">{b.d}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
