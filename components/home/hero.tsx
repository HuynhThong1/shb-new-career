"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Odometer } from "@/components/ui/odometer";
import { HERO_STATS_MOBILE, IMG, JOBS, MD, POPULAR } from "@/lib/data";
import { AwardBadge } from "./award-badge";

type Option = { value: string; label: string; n: number };

/** Options sorted by number of open jobs, "all" first. */
function options(all: string[], key: "kv" | "unit", allLabel: string): Option[] {
  const count = (v: string) => JOBS.filter((j) => j[key] === v).length;
  return [{ value: "", label: allLabel, n: JOBS.length }].concat(all.map((v) => ({ value: v, label: v, n: count(v) })).sort((a, b) => b.n - a.n));
}
const LOC_OPTIONS = options(MD.kv, "kv", "Tất cả khu vực");
const UNIT_OPTIONS = options(MD.nganh, "unit", "Tất cả ngành nghề");

function Dropdown({ icon, value, opts, open, onToggle, onPick }: { icon: "pin" | "brief"; value: string; opts: Option[]; open: boolean; onToggle: () => void; onPick: (v: string) => void }) {
  const current = opts.find((o) => o.value === value) ?? opts[0];
  return (
    <div className="relative">
      <button type="button" className={`tap selectbtn ${open ? "open" : ""}`} onClick={onToggle} aria-haspopup="listbox" aria-expanded={open}>
        <Icon name={icon} size={20} stroke="#141625" strokeWidth={1.8} />
        <span className="flex-1 truncate">{current.label}</span>
        <Icon name="chevronDown" size={18} stroke="#141625" className="dd-chev" />
      </button>
      {open && (
        <div className="dd-pop" role="listbox">
          {opts.map((o, i) => (
            <button
              key={o.value || "all"}
              type="button"
              role="option"
              aria-selected={o.value === value}
              className={`dd-opt ${o.value === value ? "on" : ""}`}
              style={{ animationDelay: `${Math.min(i, 8) * 0.03}s` }}
              onClick={() => onPick(o.value)}
            >
              <span className="flex-1">{o.label}</span>
              <span className="dd-n">{o.n}</span>
              <Icon name="check" size={16} stroke="#F58220" strokeWidth={2.6} className="dd-check" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Hero() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [unit, setUnit] = useState("");
  const [dd, setDd] = useState<"" | "loc" | "unit">("");

  const search = () => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (loc) p.append("f", loc);
    if (unit) p.append("f", unit);
    const s = p.toString();
    router.push(`/viec-lam${s ? `?${s}` : ""}`);
  };

  return (
    <section className="spot relative z-[3] overflow-hidden bg-[linear-gradient(160deg,#1E1D5C_0%,#2F2E79_50%,#423F96_100%)] text-white md:overflow-visible md:pt-32 md:pb-16 max-md:-mt-16 max-md:pt-[88px] max-md:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <i className="blob b1 max-md:!top-[55%] max-md:!left-[-80px] max-md:!size-[300px]" />
        <i className="blob b2 max-md:!top-[-60px] max-md:!left-[55%] max-md:!size-[220px]" />
        <div className="spot-layer max-md:hidden" />
        <span className="px pointer-events-none absolute inset-0" style={{ "--k": 0.35 } as React.CSSProperties}>
          <i className="deco absolute rounded-full bg-orange md:-top-[140px] md:-right-[140px] md:size-[520px] max-md:-top-[132px] max-md:-left-[144px] max-md:size-[260px]" />
        </span>
      </div>

      <div className="wrap relative grid items-center gap-12 md:grid-cols-[minmax(0,600fr)_minmax(0,552fr)]">
        <div>
          <div className="rise inline-flex h-7 items-center gap-2 rounded-full border border-white/30 bg-white/10 pr-3 pl-2.5 text-[13px] text-lavender-light">
            <i className="size-2 rounded-full bg-orange" />
            <Odometer value="248" base={0.1} />
            &nbsp;<span className="max-md:hidden">vị trí đang tuyển trên toàn quốc</span>
            <span className="md:hidden">vị trí đang tuyển</span>
          </div>
          <h1 className="mt-6 text-[clamp(44px,4.45vw,64px)] leading-[1.19] font-bold tracking-[-.5px] max-md:mt-5 max-md:text-[28px] max-md:leading-9 max-md:tracking-normal">
            <span className="line">
              <span style={{ animationDelay: ".1s" }}>
                Nơi khởi nguồn <span className="shimmer md:hidden">khát vọng</span>
              </span>
            </span>
            <span className="line">
              <span style={{ animationDelay: ".22s" }}>
                <span className="shimmer max-md:hidden">khát vọng</span> dẫn đầu
              </span>
            </span>
          </h1>
          <p className="rise mt-6 text-lg leading-[30px] text-lavender max-md:hidden" style={{ animationDelay: ".16s" }}>
            Gia nhập SHB – môi trường chuyên nghiệp, thân thiện và nhân văn, nơi con người được coi trọng và cơ hội phát triển luôn mở rộng.
          </p>
          <div className="rise mt-6 flex gap-3 max-md:hidden" style={{ animationDelay: ".24s" }}>
            <Link href="/#why" className="tap btn-ghost-dark">
              <Icon name="play" size={20} stroke="#fff" strokeWidth={1.8} />
              Cuộc sống tại SHB
            </Link>
            <Link href="/viec-lam" className="tap btn-primary magnet h-[52px] px-6 text-base shadow-[0_14px_28px_-12px_rgba(245,130,32,.9)]">
              Khám phá việc làm
              <Icon name="arrowRight" size={18} stroke="#fff" className="nudge" />
            </Link>
          </div>
        </div>

        <div className="px relative aspect-[552/500] max-md:hidden" style={{ "--k": -0.08 } as React.CSSProperties}>
          <div className="imgReveal size-full overflow-hidden rounded-3xl">
            <Image src={IMG.hero} alt="Đội ngũ SHB" width={552} height={500} priority className="block size-full object-cover" />
          </div>
          <div className="px absolute bottom-9 -left-9 z-[2]" style={{ "--k": -0.22 } as React.CSSProperties}>
            <div className="pop-in" style={{ animationDelay: "1s" }}>
              <AwardBadge />
            </div>
          </div>
        </div>
      </div>

      {/* search */}
      <div className="wrap rise relative z-[6] mt-12 max-md:mt-5" style={{ animationDelay: ".3s" }}>
        {dd && <button type="button" aria-label="Đóng danh sách" onClick={() => setDd("")} className="fixed inset-0 z-[1] cursor-default bg-transparent" />}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDd("");
            search();
          }}
          className="relative z-[2] flex items-center gap-4 rounded-[20px] bg-white text-ink shadow-[0_24px_48px_-24px_rgba(10,10,40,.6)] md:h-[72px] md:pr-2.5 md:pl-7 max-md:h-14 max-md:gap-2 max-md:rounded-2xl max-md:pr-1.5 max-md:pl-4"
        >
          <Icon name="search" size={22} stroke="#5B5E73" className="max-md:hidden" />
          <label htmlFor="hq" className="sr">
            Tìm việc
          </label>
          <input id="hq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Vị trí, kỹ năng hoặc từ khóa…" className="min-w-0 flex-1 border-0 text-[17px] outline-none max-md:text-base" />
          <div className="contents max-lg:hidden">
            <i className="h-8 w-px bg-line" />
            <Dropdown
              icon="pin"
              value={loc}
              opts={LOC_OPTIONS}
              open={dd === "loc"}
              onToggle={() => setDd(dd === "loc" ? "" : "loc")}
              onPick={(v) => {
                setLoc(v);
                setDd("");
              }}
            />
            <i className="h-8 w-px bg-line" />
            <Dropdown
              icon="brief"
              value={unit}
              opts={UNIT_OPTIONS}
              open={dd === "unit"}
              onToggle={() => setDd(dd === "unit" ? "" : "unit")}
              onPick={(v) => {
                setUnit(v);
                setDd("");
              }}
            />
          </div>
          <Link href="/viec-lam" aria-label="Bộ lọc" className="tap flex size-11 shrink-0 items-center justify-center rounded-full border border-line md:hidden">
            <Icon name="filter" size={18} stroke="#141625" />
          </Link>
          <button type="submit" className="tap btn-primary magnet h-[52px] px-7 text-[17px] max-md:h-11 max-md:px-5 max-md:text-[15px]">
            <Icon name="search" size={20} stroke="#fff" strokeWidth={2.2} className="max-md:hidden" />
            <span className="max-md:hidden">Tìm việc</span>
            <span className="md:hidden">Tìm</span>
          </button>
        </form>
        <div className="no-scrollbar mt-5 flex items-center gap-2 max-md:-mx-4 max-md:overflow-x-auto max-md:px-4">
          <span className="text-[15px] text-lavender max-md:hidden">Phổ biến:</span>
          {POPULAR.map((l, i) => (
            <Link
              key={l}
              href={`/viec-lam?q=${encodeURIComponent(l)}`}
              className="tap chip-dark rise inline-flex shrink-0 items-center max-md:text-sm"
              style={{ animationDelay: `${0.55 + i * 0.06}s` }}
            >
              {l}
            </Link>
          ))}
        </div>
      </div>

      {/* phone: quick stats instead of the photo */}
      <div className="relative grid grid-cols-3 gap-2 px-4 pt-5 md:hidden">
        {HERO_STATS_MOBILE.map((s, i) => (
          <div key={s.l} className="rise flex h-[70px] flex-col justify-center rounded-xl border border-white/20 bg-white/15 text-center" style={{ animationDelay: `${0.25 + i * 0.08}s` }}>
            <div className="flex justify-center text-lg leading-[26px] font-semibold">
              <Odometer value={s.v} base={0.25 + i * 0.15} />
            </div>
            <div className="text-xs leading-[18px] text-lavender">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
