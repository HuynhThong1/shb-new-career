"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { MobileHeading, SectionHeading } from "@/components/ui/section-heading";
import { STEPS } from "@/lib/data";

const NUM_TRANSITION = "background-color .4s, color .4s, transform .5s cubic-bezier(.3,1.5,.5,1), box-shadow .4s, border-color .4s";

/**
 * "4 bước để gia nhập SHB" – the progress line fills step by step once the
 * section is in view, pauses while hovering a step, then loops.
 */
export function Process() {
  const { ask } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [reset, setReset] = useState(false);
  const paused = useRef(false);
  const hold = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          setTimeout(() => setSeen(true), 150);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const t = setInterval(() => {
      if (paused.current) return;
      setIdx((i) => {
        if (i >= 3) {
          hold.current += 1;
          if (hold.current >= 2) {
            hold.current = 0;
            setReset(true);
            return 0;
          }
          return i;
        }
        setReset(false);
        return i + 1;
      });
    }, 1800);
    return () => clearInterval(t);
  }, [seen]);

  const pick = (i: number) => {
    paused.current = true;
    setReset(false);
    setIdx(i);
  };

  const numStyle = (i: number): React.CSSProperties =>
    i <= idx
      ? {
          background: "#F58220",
          color: "#fff",
          border: "2px solid #F58220",
          transform: `scale(${i === idx ? 1.14 : 1})`,
          boxShadow: i === idx ? "0 0 0 8px rgba(245,130,32,.16), 0 10px 22px -8px rgba(245,130,32,.8)" : undefined,
        }
      : { background: "#fff", color: "#2F2E79", border: "2px solid #E4E5EC" };
  const fillDur = reset ? ".5s cubic-bezier(.4,0,.2,1)" : "1.6s cubic-bezier(.45,0,.25,1)";

  return (
    <section id="process" className="bg-white py-24 max-md:bg-transparent max-md:pt-8 max-md:pb-7">
      <div ref={ref}>
        {/* desktop: horizontal timeline */}
        <div className="max-md:hidden">
          <SectionHeading center eyebrow="QUY TRÌNH TUYỂN DỤNG" title="4 bước để gia nhập SHB" sub="Minh bạch ở từng bước – bạn luôn biết hồ sơ của mình đang ở đâu." />
          <div className="wrap relative mt-12 grid grid-cols-4 gap-6" onMouseLeave={() => (paused.current = false)}>
            <i aria-hidden="true" className="absolute top-[27px] right-[12.5%] left-[12.5%] h-0.5 bg-line" />
            <i
              aria-hidden="true"
              className="absolute top-[27px] left-[12.5%] h-0.5 bg-[linear-gradient(90deg,#F58220,#FFB25C)] shadow-[0_0_12px_rgba(245,130,32,.6)]"
              style={{ width: `${idx * 25}%`, transition: `width ${fillDur}` }}
            />
            {STEPS.map((s, i) => (
              <div key={s.t} className="rise relative text-center" style={{ animationDelay: `${i * 0.1}s` }} onMouseEnter={() => pick(i)}>
                <span className="mx-auto flex size-14 items-center justify-center rounded-full text-base font-bold" style={{ ...numStyle(i), transition: NUM_TRANSITION }}>
                  0{i + 1}
                </span>
                <div
                  className="card mt-6 h-[190px] p-5 text-left transition-[border-color,box-shadow,transform,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                  style={i === idx ? { borderColor: "#F58220", boxShadow: "0 22px 40px -22px rgba(245,130,32,.7)", transform: "translateY(-6px)" } : { opacity: i < idx ? 1 : 0.55 }}
                >
                  <span className="tag-unit">{s.time}</span>
                  <div className="mt-3 text-lg font-semibold">{s.t}</div>
                  <div className="mt-1.5 text-sm leading-[1.6] text-muted">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center gap-3">
            <button type="button" className="tap btn-outline h-[52px] px-7 text-base" onClick={() => ask("Quy trình tuyển dụng gồm những bước nào?", "process")}>
              Hướng dẫn chi tiết
            </button>
            <Link href="/viec-lam" className="tap btn-primary h-[52px] px-7 text-base">
              Bắt đầu ứng tuyển
              <Icon name="arrowRight" size={18} stroke="#fff" className="nudge" />
            </Link>
          </div>
        </div>

        {/* phone: vertical timeline */}
        <div className="md:hidden">
          <div className="rise px-4">
            <MobileHeading eyebrow="QUY TRÌNH TUYỂN DỤNG" title="4 bước để gia nhập SHB" />
          </div>
          <div className="px-4 pt-4">
            {STEPS.map((s, i) => (
              <button key={s.t} type="button" className="rise flex w-full gap-3 text-left" style={{ animationDelay: `${i * 0.1}s` }} onClick={() => pick(i)}>
                <span className="flex w-8 shrink-0 flex-col items-center gap-1">
                  <span className="flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-all duration-500" style={numStyle(i)}>
                    0{i + 1}
                  </span>
                  {i < STEPS.length - 1 && (
                    <i className="relative min-h-6 w-0.5 flex-1 overflow-hidden rounded-[1px] bg-line">
                      <i className="absolute top-0 left-0 w-full bg-[linear-gradient(#F58220,#FFB25C)]" style={{ height: i < idx ? "100%" : "0%", transition: `height ${fillDur}` }} />
                    </i>
                  )}
                </span>
                <span className="min-w-0 flex-1 pt-1 pb-5 transition-opacity duration-500" style={{ opacity: i <= idx ? 1 : 0.55 }}>
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-base leading-6 font-semibold text-ink">{s.t}</span>
                    <span className="rounded-full bg-navy-soft px-2.5 py-[3px] text-xs font-semibold whitespace-nowrap text-navy">{s.time}</span>
                  </span>
                  <span className="mt-1 block text-sm leading-[22px] text-muted">{s.d}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="px-4 pt-1">
            <Link href="/viec-lam" className="tap block w-full rounded-full bg-orange p-[13px] text-center font-semibold text-white">
              Bắt đầu ứng tuyển
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
