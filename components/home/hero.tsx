"use client";

import Image from "next/image";
import Link, { useVersionRouter } from "@/components/version/vlink";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Odometer } from "@/components/ui/odometer";
import { IMG, JOBS, MD, POPULAR } from "@/lib/data";
import { AwardBadge } from "./award-badge";

type Option = { value: string; label: string; n: number };

/** Options with at least one open job, sorted by count, "all" first. */
function options(all: string[], key: "kv" | "unit", allLabel: string): Option[] {
  const count = (v: string) => JOBS.filter((j) => j[key] === v).length;
  const list = all
    .map((v) => ({ value: v, label: v, n: count(v) }))
    .filter((o) => o.n > 0)
    .sort((a, b) => b.n - a.n);
  return [{ value: "", label: allLabel, n: JOBS.length }, ...list];
}
const LOC_OPTIONS = options(MD.kv, "kv", "Tất cả khu vực");
const UNIT_OPTIONS = options(MD.nganh, "unit", "Tất cả ngành nghề");

function Dropdown({
  id,
  icon,
  label,
  value,
  opts,
  open,
  onToggle,
  onClose,
  onPick,
}: {
  id: string;
  icon: "pin" | "brief";
  label: string;
  value: string;
  opts: Option[];
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onPick: (v: string) => void;
}) {
  const current = opts.find((o) => o.value === value) ?? opts[0];
  const selIdx = Math.max(0, opts.indexOf(current));
  const [active, setActive] = useState(selIdx);
  const [wasOpen, setWasOpen] = useState(open);
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  // Each time the list opens, start from the selected option.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setActive(selIdx);
  }

  useEffect(() => {
    if (!open) return;
    popRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const pick = (i: number) => {
    onPick(opts[i].value);
    btnRef.current?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        onToggle();
      }
      return;
    }
    const last = opts.length - 1;
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a >= last ? 0 : a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? last : a - 1));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setActive(e.key === "Home" ? 0 : last);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    }
  };

  return (
    <div className="relative" onKeyDown={onKey}>
      <button
        ref={btnRef}
        type="button"
        role="combobox"
        className={`tap selectbtn ${open ? "open" : ""}`}
        onClick={onToggle}
        aria-label={`${label}: ${current.label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
      >
        <Icon name={icon} size={20} stroke="#11131B" strokeWidth={1.8} />
        <span className="flex-1 truncate">{current.label}</span>
        <Icon name="chevronDown" size={18} stroke="#11131B" className="dd-chev" />
      </button>
      {open && (
        <div ref={popRef} id={`${id}-list`} className="dd-pop" role="listbox" aria-label={label}>
          {opts.map((o, i) => (
            <button
              key={o.value || "all"}
              id={`${id}-${i}`}
              data-i={i}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={o.value === value}
              className={`dd-opt ${o.value === value ? "on" : ""} ${i === active ? "kb" : ""}`}
              style={{ animationDelay: `${Math.min(i, 8) * 0.03}s` }}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(i)}
            >
              <span className="min-w-0 flex-1 truncate">{o.label}</span>
              <span className="dd-n">{o.n}</span>
              <Icon name="check" size={16} stroke="#F37021" strokeWidth={2.6} className="dd-check" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Hero() {
  const router = useVersionRouter();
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
    <section className="hero-warm mhero relative z-[3] pt-32 pb-[72px] text-title-deep" style={{ "--spot": "rgba(255,255,255,.55)" } as React.CSSProperties}>
      {/* visual cue: vòng cung + ô vuông theo brand kit, di chuyển theo chuột (.mp, độ sâu --d) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="mp-spot" />
        <i className="vc vc1 mp" style={{ "--d": -18 } as React.CSSProperties} />
        <i className="vc vc2 mp" style={{ "--d": -30 } as React.CSSProperties} />
        <i className="vc vc3 mp" style={{ "--d": -46 } as React.CSSProperties} />
        <i className="vc-sq mp" style={{ "--d": 26 } as React.CSSProperties} />
      </div>

      <div className="wrap hero-grid relative grid grid-cols-[minmax(0,600fr)_minmax(0,552fr)] items-center gap-12">
        <div>
          <div className="rise hero-badge inline-flex h-[30px] items-center gap-2 rounded-full pr-3 pl-2.5 text-[13px] font-medium">
            <i className="size-2 rounded-full bg-orange" />
            <Odometer value="248" base={0.1} />
            &nbsp;vị trí đang tuyển trên toàn quốc
          </div>
          <h1 className="hero-h1 mt-6 text-[clamp(44px,4.45vw,64px)] leading-[1.19] font-bold tracking-[-.5px]">
            <span className="line">
              <span style={{ animationDelay: ".1s" }}>Nơi khởi nguồn</span>
            </span>
            <span className="line">
              <span style={{ animationDelay: ".22s" }}>
                <span className="shimmer">khát vọng</span> dẫn đầu
              </span>
            </span>
          </h1>
          <p className="rise mt-6 text-lg leading-[30px] text-body" style={{ animationDelay: ".16s" }}>
            Gia nhập SHB – môi trường chuyên nghiệp, thân thiện và nhân văn, nơi con người được coi trọng và cơ hội phát triển luôn mở rộng.
          </p>
          <div className="rise hero-acts mt-6 flex gap-3" style={{ animationDelay: ".24s" }}>
            <Link href="/ve-shb" className="tap btn-ghost-light">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-navy" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M10 8.5v7l5.5-3.5z" />
              </svg>
              Cuộc sống tại SHB
            </Link>
            {/* primary luôn nằm bên phải */}
            <Link href="/viec-lam" className="tap btn-primary magnet h-[52px] px-6 text-base shadow-[0_14px_28px_-12px_rgba(243,112,33,.9)]">
              Khám phá việc làm
              <Icon name="arrowRight" size={18} stroke="#fff" className="nudge" />
            </Link>
          </div>
        </div>

        <div className="px hero-media relative aspect-[552/500]" style={{ "--k": -0.08 } as React.CSSProperties}>
          <div className="imgReveal mp size-full overflow-hidden rounded-3xl" style={{ "--d": 14 } as React.CSSProperties}>
            <Image src={IMG.hero} alt="Đội ngũ SHB" width={552} height={500} priority className="block size-full object-cover" />
          </div>
          <div className="px absolute bottom-9 -left-9 z-[2]" style={{ "--k": -0.22 } as React.CSSProperties}>
            <div className="pop-in mp" style={{ "--d": 36, animationDelay: "1s" } as React.CSSProperties}>
              <AwardBadge />
            </div>
          </div>
        </div>
      </div>

      {/* search */}
      <div className="wrap rise relative z-[6] mt-12" style={{ animationDelay: ".3s" }}>
        {dd && <button type="button" aria-label="Đóng danh sách" onClick={() => setDd("")} className="fixed inset-0 z-[1] cursor-default bg-transparent" />}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDd("");
            search();
          }}
          className="hero-search relative z-[2] flex h-[72px] items-center gap-4 rounded-[20px] bg-white pr-2.5 pl-7 text-ink shadow-[0_28px_56px_-30px_rgba(209,88,0,.45),0_0_0_1px_rgba(243,112,33,.12)]"
        >
          <Icon name="search" size={22} stroke="#686B78" />
          <span className="hs-q flex min-w-0 flex-1 items-center">
            <label htmlFor="hq" className="sr">
              Tìm việc
            </label>
            <input id="hq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Vị trí, kỹ năng hoặc từ khóa…" className="w-full min-w-0 flex-1 border-0 text-[17px] outline-none" />
          </span>
          <i className="hs-div h-8 w-px bg-line" />
          <div className="hs-sel">
            <Dropdown
              id="dd-loc"
              icon="pin"
              label="Khu vực"
              value={loc}
              opts={LOC_OPTIONS}
              open={dd === "loc"}
              onToggle={() => setDd(dd === "loc" ? "" : "loc")}
              onClose={() => setDd("")}
              onPick={(v) => {
                setLoc(v);
                setDd("");
              }}
            />
          </div>
          <i className="hs-div h-8 w-px bg-line" />
          <div className="hs-sel">
            <Dropdown
              id="dd-unit"
              icon="brief"
              label="Ngành nghề"
              value={unit}
              opts={UNIT_OPTIONS}
              open={dd === "unit"}
              onToggle={() => setDd(dd === "unit" ? "" : "unit")}
              onClose={() => setDd("")}
              onPick={(v) => {
                setUnit(v);
                setDd("");
              }}
            />
          </div>
          <button type="submit" className="tap btn-primary magnet h-[52px] px-7 text-[17px]">
            <Icon name="search" size={20} stroke="#fff" strokeWidth={2.2} />
            Tìm việc
          </button>
        </form>
        <div className="hero-pop mt-5 flex items-center gap-2">
          <span className="flex-none text-[15px] text-muted">Phổ biến:</span>
          {POPULAR.map((l, i) => (
            <Link key={l} href={`/viec-lam?q=${encodeURIComponent(l)}`} className="tap chip-light rise inline-flex shrink-0 items-center" style={{ animationDelay: `${0.55 + i * 0.06}s` }}>
              {l}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
