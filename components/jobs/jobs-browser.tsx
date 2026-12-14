"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { countFor, FILTER_GROUPS, filterJobs, IMG, JOBS, MD, QUICK_FILTERS, type FilterKey } from "@/lib/data";
import { JobRow } from "./job-card";

type Selected = Record<string, boolean>;
const active = (s: Selected) => Object.keys(s).filter((k) => s[k]);

/** Filter groups with counts; long groups show the 6 most relevant until expanded. */
function groupsView(selected: Selected, expanded: Partial<Record<FilterKey, boolean>>) {
  return FILTER_GROUPS.map(([key, title]) => {
    const all = MD[key].map((label) => ({ label, n: countFor(key, label) }));
    const long = all.length > 6;
    const open = !!expanded[key];
    const items = long && !open ? [...all].sort((a, b) => Number(!!selected[b.label]) - Number(!!selected[a.label]) || b.n - a.n).slice(0, 6) : all;
    return { key, title, items, long, open, total: all.length };
  });
}

function Skeleton({ phone = false }: { phone?: boolean }) {
  return phone ? (
    <div className="flex items-center gap-3 rounded-[14px] border border-line bg-white p-2.5">
      <div className="skel size-14" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="skel h-3 w-2/5" />
        <div className="skel h-3.5 w-[85%]" />
        <div className="skel h-2.5 w-3/5" />
      </div>
    </div>
  ) : (
    <div className="card flex items-center gap-5 p-5">
      <div className="skel size-24 !rounded-xl" />
      <div className="flex flex-1 flex-col gap-2.5">
        <div className="skel h-3.5 w-1/5" />
        <div className="skel h-[18px] w-3/5" />
        <div className="skel h-3 w-2/5" />
      </div>
    </div>
  );
}

/** Reads the initial search and filters from the URL (from the home search). */
export function JobsBrowserFromParams() {
  const sp = useSearchParams();
  return <JobsBrowser initialQ={sp.get("q") ?? ""} initialFilters={sp.getAll("f")} />;
}

export function JobsBrowser({ initialQ = "", initialFilters = [] }: { initialQ?: string; initialFilters?: string[] }) {
  const { ask } = useApp();
  const [q, setQ] = useState(initialQ);
  const [selected, setSelected] = useState<Selected>(() => Object.fromEntries(initialFilters.map((f) => [f, true])));
  const [expanded, setExpanded] = useState<Partial<Record<FilterKey, boolean>>>({});
  // Desktop sidebar accordion: "NỔI BẬT" is open first, plus any group that already has a selection from the URL.
  const [fopen, setFopen] = useState<Partial<Record<FilterKey, boolean>>>(() => {
    const open: Partial<Record<FilterKey, boolean>> = { tag: true };
    for (const k of Object.keys(MD) as FilterKey[]) if (MD[k].some((label) => initialFilters.includes(label))) open[k] = true;
    return open;
  });
  const [loading, setLoading] = useState(true);
  const [more, setMore] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [draft, setDraft] = useState<Selected>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Short loading state on arrival and after each change (results come from the ATS in production).
  const reload = (ms = 500, after?: () => void) => {
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setLoading(false);
      after?.();
    }, ms);
  };
  useEffect(() => {
    timer.current = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer.current);
  }, []);

  const toggle = (label: string) => {
    setSelected((s) => ({ ...s, [label]: !s[label] }));
    reload();
  };
  const clear = () => {
    setSelected({});
    reload();
  };

  const matching = filterJobs(JOBS, active(selected));
  const list = more ? matching : matching.slice(0, 5);
  const canMore = !more && !loading && matching.length >= 5;
  const isEmpty = !loading && matching.length === 0;
  const askCv = () => ask("Mình muốn gửi CV để nhận gợi ý", "cv");
  const groups = groupsView(selected, expanded);
  const sheetGroups = groupsView(draft, expanded);
  const filterCount = active(selected).length;

  return (
    <>
      {/* ---------- desktop hero ---------- */}
      <section className="bg-[linear-gradient(160deg,#1E1D5C,#2F2E79_60%,#423F96)] pt-28 pb-10 text-white max-md:hidden">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-sm text-lavender">
            <Link href="/">Trang chủ</Link> / <span className="text-white">Việc làm</span>
          </nav>
          <h1 className="mt-3 text-[40px] leading-[52px] font-bold">Việc làm tại SHB</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              reload();
            }}
            className="mt-6 flex h-16 items-center gap-3.5 rounded-2xl bg-white pr-2 pl-6 text-ink"
          >
            <Icon name="search" size={20} stroke="#5B5E73" />
            <label htmlFor="jq" className="sr">
              Tìm việc
            </label>
            <input id="jq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Vị trí, kỹ năng hoặc từ khóa…" className="min-w-0 flex-1 border-0 text-base outline-none" />
            <button type="submit" className="tap btn-primary h-12 px-7 text-base">
              Tìm việc
            </button>
          </form>
        </div>
      </section>

      {/* ---------- phone search + quick filters ---------- */}
      <div className="md:hidden">
        <div className="bg-navy px-4 pt-3.5 pb-[18px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              reload();
            }}
            className="flex items-center gap-2 rounded-[14px] bg-white p-1.5 pl-3.5"
          >
            <label htmlFor="jq2" className="sr">
              Tìm việc
            </label>
            <input id="jq2" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Vị trí, kỹ năng…" className="min-w-0 flex-1 border-0 text-[15px] outline-none" />
            <button type="submit" className="tap rounded-[10px] bg-orange px-3.5 py-[9px] text-sm font-semibold text-white">
              Tìm
            </button>
          </form>
        </div>
        <div className="track pt-3.5 !gap-2">
          <button
            type="button"
            className="tap fs-btn"
            aria-label="Mở bộ lọc"
            onClick={() => {
              setDraft(selected);
              setSheet(true);
            }}
          >
            <Icon name="filter" size={16} stroke="#fff" />
            Bộ lọc
            {filterCount > 0 && <i>{filterCount}</i>}
          </button>
          {QUICK_FILTERS.map((f) => (
            <button key={f} type="button" className={`chip tap flex items-center gap-1.5 !h-9 !px-3.5 !text-[13px] ${selected[f] ? "on" : ""}`} aria-pressed={!!selected[f]} onClick={() => toggle(f)}>
              {f}
              {selected[f] && <Icon name="close" size={12} stroke="#fff" strokeWidth={2.4} />}
            </button>
          ))}
        </div>
        <div className="flex justify-between px-4 pt-2 text-[13px] text-muted">
          <span>
            <b className="text-ink">{matching.length}</b> việc làm phù hợp
          </span>
          <span>Mới nhất</span>
        </div>
      </div>

      <div className="wrap grid grid-cols-[280px_1fr] gap-8 pt-8 pb-16 max-lg:grid-cols-[240px_1fr] max-md:!w-full max-md:grid-cols-1 max-md:px-4 max-md:pt-3 max-md:pb-4">
        {/* ---------- desktop filters ---------- */}
        <aside className="card sticky top-[104px] self-start p-6 max-md:hidden" aria-label="Bộ lọc">
          <div className="flex items-center justify-between">
            <div className="text-lg font-bold text-navy">Bộ lọc</div>
            <button type="button" className="text-sm font-semibold text-orange-ink" onClick={clear}>
              Xoá tất cả
            </button>
          </div>
          <div className="fg-list">
            {groups.map((g) => {
              const isOpen = !!fopen[g.key];
              const selN = MD[g.key].filter((label) => selected[label]).length;
              return (
                <div key={g.key} className={`fg ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="fg-head"
                    id={`fg-h-${g.key}`}
                    aria-expanded={isOpen}
                    aria-controls={`fg-b-${g.key}`}
                    onClick={() => setFopen((o) => ({ ...o, [g.key]: !o[g.key] }))}
                  >
                    <span className="fg-t">{g.title}</span>
                    {selN > 0 && !isOpen && (
                      <span className="fg-sel" aria-label={`${selN} lựa chọn đang áp dụng`}>
                        {selN}
                      </span>
                    )}
                    <Icon name="chevronDown" size={16} strokeWidth={2.2} className="fg-chev" />
                  </button>
                  {isOpen && (
                    <div className="fg-body" id={`fg-b-${g.key}`} role="group" aria-labelledby={`fg-h-${g.key}`}>
                      <div className="flex flex-col gap-1">
                        {g.items.map((f) => (
                          <label key={f.label} className="check">
                            <input type="checkbox" checked={!!selected[f.label]} onChange={() => toggle(f.label)} />
                            <span className="flex-1">{f.label}</span>
                            <span className="fcount">{f.n}</span>
                          </label>
                        ))}
                      </div>
                      {g.long && (
                        <button type="button" className="fmore" onClick={() => setExpanded((x) => ({ ...x, [g.key]: !x[g.key] }))}>
                          {g.open ? "Thu gọn" : `Xem tất cả (${g.total})`}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between max-md:hidden">
            <div className="text-base text-muted">
              <b className="text-xl text-ink">{matching.length}</b> việc làm phù hợp
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {active(selected).map((f) => (
                <button key={f} type="button" className="chip on tap flex items-center gap-1.5" onClick={() => toggle(f)} aria-label={`Bỏ lọc ${f}`}>
                  {f}
                  <Icon name="close" size={12} stroke="#fff" strokeWidth={2.4} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 max-md:mt-0 max-md:gap-2.5" aria-busy={loading}>
            {loading
              ? [1, 2, 3, 4, 5].map((k) => (
                  <div key={k}>
                    <div className="max-md:hidden">
                      <Skeleton />
                    </div>
                    <div className="md:hidden">
                      <Skeleton phone />
                    </div>
                  </div>
                ))
              : list.map((j, i) => <JobRow key={j.id} job={j} delay={i * 0.05} />)}
          </div>

          {isEmpty && (
            <div className="card rise border-dashed p-10 text-center max-md:mt-2 max-md:rounded-2xl max-md:px-4 max-md:py-6">
              <Image src={IMG.mascot} alt="" width={96} height={126} className="mascot-float mx-auto h-[126px] w-24 object-contain max-md:h-[94px] max-md:w-[72px]" />
              <div className="mt-3 text-lg font-semibold max-md:mt-2 max-md:text-base">Chưa có việc làm khớp bộ lọc</div>
              <div className="mt-1.5 text-[15px] text-muted max-md:text-[13px]">Thử bỏ bớt bộ lọc, hoặc gửi CV để Camie gợi ý và SHB lưu hồ sơ cho bạn.</div>
              <div className="mt-5 flex justify-center gap-2.5">
                <button type="button" className="tap btn-outline max-md:!h-9 max-md:!text-[13px]" onClick={clear}>
                  Xoá bộ lọc
                </button>
                <button type="button" className="tap btn-primary h-11 px-[22px] max-md:h-9 max-md:px-4 max-md:text-[13px]" onClick={askCv}>
                  Gửi CV cho Camie
                </button>
              </div>
            </div>
          )}

          {canMore && (
            <div className="mt-6 text-center max-md:hidden">
              <button type="button" className="tap btn-outline mx-auto" onClick={() => reload(700, () => setMore(true))}>
                Xem thêm việc làm
              </button>
            </div>
          )}

          {!loading && matching.length > 0 && (
            <div className="jobs-tp rise max-md:!mt-4 max-md:!gap-3 max-md:!p-3.5">
              <Image src={IMG.camie} alt="" width={44} height={44} className="size-11 flex-none rounded-full border border-[#F5D9C2] bg-white max-md:hidden" />
              <div className="min-w-0 flex-1">
                <b className="max-md:!text-sm">Không thấy vị trí phù hợp?</b>
                <small className="max-md:!text-[12.5px]">
                  <span className="max-md:hidden">Gửi CV, Camie gợi ý ngay và SHB lưu hồ sơ để liên hệ khi có vị trí mới.</span>
                  <span className="md:hidden">Gửi CV, Camie gợi ý ngay và SHB lưu hồ sơ cho bạn.</span>
                </small>
              </div>
              <button type="button" className="tap btn-primary h-11 flex-none px-[22px] max-md:h-auto max-md:px-4 max-md:py-2.5 max-md:text-[13px] max-md:font-bold" onClick={askCv}>
                Gửi CV
              </button>
            </div>
          )}

          {canMore && (
            <div className="pt-4 text-center md:hidden">
              <button type="button" className="tap rounded-full border-[1.5px] border-navy px-[22px] py-[11px] text-sm font-semibold text-navy" onClick={() => reload(700, () => setMore(true))}>
                Xem thêm việc làm
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ---------- phone filter sheet ---------- */}
      {sheet &&
        createPortal(
          <>
            <button type="button" className="backdrop md:hidden" style={{ zIndex: 34 }} aria-label="Đóng bộ lọc" onClick={() => setSheet(false)} />
            <div className="sheet md:hidden" role="dialog" aria-modal="true" aria-label="Bộ lọc việc làm" style={{ zIndex: 35, maxHeight: "86%" }}>
              <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
                <div className="text-lg font-extrabold text-navy">Bộ lọc</div>
                <button type="button" className="tap flex size-9 items-center justify-center rounded-full bg-line-soft" aria-label="Đóng" onClick={() => setSheet(false)}>
                  <Icon name="close" size={16} stroke="#141625" />
                </button>
              </div>
              <div className="fs-body">
                {sheetGroups.map((g) => (
                  <div key={g.key} className="fs-g">
                    <div className="fs-t">{g.title}</div>
                    <div className="fs-items">
                      {g.items.map((f) => (
                        <button
                          key={f.label}
                          type="button"
                          className={`tap fs-chip ${draft[f.label] ? "on" : ""}`}
                          aria-pressed={!!draft[f.label]}
                          onClick={() => setDraft((d) => ({ ...d, [f.label]: !d[f.label] }))}
                        >
                          {f.label}
                          <small>{f.n}</small>
                        </button>
                      ))}
                    </div>
                    {g.long && (
                      <button type="button" className="fs-more" onClick={() => setExpanded((x) => ({ ...x, [g.key]: !x[g.key] }))}>
                        {g.open ? "Thu gọn" : `Xem tất cả (${g.total})`}
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="fs-foot">
                <button type="button" className="tap h-12 flex-1 rounded-full border-[1.5px] border-navy font-bold text-navy" onClick={() => setDraft({})}>
                  Xoá lọc
                </button>
                <button
                  type="button"
                  className="tap h-12 flex-[2] rounded-full bg-orange font-bold text-white"
                  onClick={() => {
                    setSelected(draft);
                    setSheet(false);
                    reload();
                  }}
                >
                  Xem {filterJobs(JOBS, active(draft)).length} việc làm
                </button>
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
