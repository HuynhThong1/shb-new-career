"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { getJob, IMG } from "@/lib/data";
import { ApplyDialog } from "./apply-dialog";

const ApplyContext = createContext<() => void>(() => {});

/** Owns the apply dialog for a job page; buttons anywhere below can open it. */
export function JobApplyProvider({ jobId, children }: { jobId: string; children: ReactNode }) {
  const job = getJob(jobId)!;
  const { setCurrentJob, pendingApply, consumePendingApply } = useApp();
  const [open, setOpen] = useState(false);
  const [preloaded, setPreloaded] = useState(false);

  useEffect(() => {
    setCurrentJob(jobId);
    return () => setCurrentJob(null);
  }, [jobId, setCurrentJob]);

  // Arriving from Camie's "apply to the best match": open with the chat CV attached.
  useEffect(() => {
    if (!pendingApply) return;
    consumePendingApply();
    const t = setTimeout(() => {
      setPreloaded(true);
      setOpen(true);
    }, 650);
    return () => clearTimeout(t);
  }, [pendingApply, consumePendingApply]);

  return (
    <ApplyContext.Provider
      value={() => {
        setPreloaded(false);
        setOpen(true);
      }}
    >
      {children}
      {open && <ApplyDialog job={job} cvPreloaded={preloaded} onClose={() => setOpen(false)} />}
    </ApplyContext.Provider>
  );
}

export function ApplyButton({ className, children }: { className: string; children: ReactNode }) {
  const openApply = useContext(ApplyContext);
  return (
    <button type="button" className={className} onClick={openApply}>
      {children}
    </button>
  );
}

export function ShareButton() {
  const { toast } = useApp();
  return (
    <button type="button" className="tap btn-outline flex-1 justify-center" onClick={() => toast("Đã sao chép liên kết")}>
      <Icon name="share" size={18} stroke="currentColor" className="text-navy" strokeWidth={1.8} />
      Chia sẻ
    </button>
  );
}

/** "Có câu hỏi về vị trí này? Hỏi Camie" card. */
export function AskCamieCard({ title, compact = false }: { title: string; compact?: boolean }) {
  const { ask } = useApp();
  return (
    <button
      type="button"
      className={`tap lift flex w-full items-center text-left text-white ${compact ? "gap-3 rounded-2xl bg-navy p-3.5" : "gap-3.5 rounded-2xl bg-navy p-[18px]"}`}
      onClick={() => ask(`Cho mình hỏi về vị trí ${title}`, "job")}
    >
      <Image src={IMG.camie} alt="" width={48} height={48} className={`rounded-full bg-white ${compact ? "size-10" : "size-12"}`} />
      <div className="flex-1">
        <div className={`font-semibold ${compact ? "text-sm" : "text-base"}`}>Có câu hỏi về vị trí này?</div>
        <div className={`text-sub-dark ${compact ? "text-xs" : "text-[13px]"}`}>Hỏi Camie – trả lời ngay</div>
      </div>
      <Icon name="arrowRight" size={18} stroke="#fff" className="nudge" />
    </button>
  );
}

/** Collapsible job sections on phones. */
export function JobAccordion({ sections }: { sections: { t: string; body: string }[] }) {
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });
  return (
    <>
      {sections.map((a, i) => (
        <div key={a.t} className="border-b border-line">
          <button
            type="button"
            className="flex w-full items-center justify-between py-4 text-[15px] font-bold text-title"
            aria-expanded={!!open[i]}
            onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
          >
            {a.t}
            <Icon name="chevronDown" size={18} stroke="currentColor" className={`chev text-navy ${open[i] ? "open" : ""}`} />
          </button>
          <div className={`acc-body ${open[i] ? "open" : ""}`}>
            <div>
              <div className="pb-4 text-sm leading-[1.7] whitespace-pre-line text-muted">{a.body}</div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
