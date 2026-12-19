"use client";

import Link from "@/components/version/vlink";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { STEPS } from "@/lib/data";

/**
 * "4 bước để gia nhập SHB" – card chồng khi cuộn (stacked sticky cards).
 * Mỗi card `position: sticky`, top = 104 + i·28px (mobile: 72/86/100/114 trong globals.css),
 * nên card sau trượt lên che card trước, lộ mép trên của các card cũ.
 */
export function Process() {
  const { ask } = useApp();
  return (
    <section id="process" data-sec="process" className="stk-sec">
      <div className="text-center">
        <h2 className="h2 rise" style={{ animationDelay: ".08s" }}>
          4 bước để gia nhập SHB
        </h2>
        <p className="sub rise" style={{ animationDelay: ".14s" }}>
          Minh bạch ở từng bước – bạn luôn biết hồ sơ của mình đang ở đâu.
        </p>
      </div>
      <div className="wrap">
        <div className="stk-list">
          {STEPS.map((s, i) => (
            <article key={s.t} className={`stk-card k${i}`} style={{ top: `${104 + i * 28}px` }}>
              <div className="stk-num" aria-hidden="true">
                0{i + 1}
              </div>
              <div>
                <span className="stk-time">{s.time}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="cta-row mt-12 flex justify-center gap-3">
        <button type="button" className="tap btn-outline h-[52px] px-7 text-base" onClick={() => ask("Quy trình tuyển dụng của SHB gồm những bước nào?", "process")}>
          Hướng dẫn chi tiết
        </button>
        <Link href="/viec-lam" className="tap btn-primary h-[52px] px-7 text-base">
          Bắt đầu ứng tuyển
          <Icon name="arrowRight" size={18} stroke="#fff" className="nudge" />
        </Link>
      </div>
    </section>
  );
}
