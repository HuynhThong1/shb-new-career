"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";

/** Số liệu hero "Về SHB": đếm lên trong 1.6s (ease-out quart) khi vào viewport 40%. */
export function AboutStats() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const run = () =>
      el.querySelectorAll<HTMLElement>("[data-to]").forEach((n) => {
        const to = Number(n.dataset.to);
        const from = Number(n.dataset.from ?? 0);
        const dot = n.dataset.dot === "1";
        const fmt = (v: number) => (dot ? Math.round(v).toLocaleString("vi-VN") : String(Math.round(v)));
        let t0 = 0;
        const step = (t: number) => {
          if (!t0) t0 = t;
          const k = Math.min(1, (t - t0) / 1600);
          n.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - k, 4)));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((x) => x.isIntersecting)) {
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="ax-stats" ref={ref}>
      <div className="ax-stat">
        <b data-to="1993" data-from="1950">
          1993
        </b>
        <span>Năm thành lập</span>
      </div>
      <div className="ax-stat">
        <b>
          <i data-to="10200" data-dot="1">
            10.200
          </i>
          +
        </b>
        <span>Cán bộ nhân viên</span>
      </div>
      <div className="ax-stat">
        <b data-to="2035" data-from="2000">
          2035
        </b>
        <span>Tầm nhìn dẫn đầu khu vực</span>
      </div>
    </div>
  );
}

/** Lưới 6 giá trị cốt lõi – hiện đủ 6 card (không carousel); vệt sáng theo con trỏ qua --mx/--my. */
export function ValuesGrid({ children }: { children: React.ReactNode }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = (e.target as Element).closest<HTMLElement>(".ax-val");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className="ax-vals-grid" id="gia-tri" onPointerMove={onMove}>
      {children}
    </div>
  );
}

export function ScrollToValuesButton() {
  return (
    <button type="button" className="tap ax-btn-ghost" onClick={() => document.getElementById("gia-tri")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
      Giá trị cốt lõi
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M6 13l6 6 6-6" />
      </svg>
    </button>
  );
}

/** TODO(SHB): link trang sản phẩm dịch vụ trên shb.com.vn. */
export function ServicesButton() {
  const { toast } = useApp();
  return (
    <button type="button" className="tap av-ghost" onClick={() => toast("Các sản phẩm dịch vụ của SHB – chuyển sang shb.com.vn")}>
      Các sản phẩm dịch vụ của SHB
      <Icon name="arrowRight" size={18} />
    </button>
  );
}
