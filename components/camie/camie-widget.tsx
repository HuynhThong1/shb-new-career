"use client";

import Image from "next/image";
import Link, { usePagePath } from "@/components/version/vlink";
import { useEffect, useRef, useState } from "react";
import { replyKind, useApp, type AskKind, type ChatMessage } from "@/components/providers/app-provider";
import { Icon, type IconName } from "@/components/ui/icons";
import { getJob, IMG } from "@/lib/data";
import { TalentPoolCard } from "./talent-pool-card";

const TOPICS: { label: string; icon: IconName; kind: AskKind }[] = [
  { label: "Tìm việc phù hợp với tôi", icon: "brief", kind: "jobs" },
  { label: "Các vòng tuyển dụng", icon: "spark", kind: "process" },
  { label: "Chế độ đãi ngộ", icon: "gift", kind: "salary" },
  { label: "Gửi CV để Camie gợi ý", icon: "upload", kind: "cv" },
];

function Avatar({ size = 30 }: { size?: number }) {
  return <Image src={IMG.camie} alt="" width={size} height={size} className="shrink-0 rounded-full border border-line bg-white" style={{ width: size, height: size }} />;
}

function Message({ m }: { m: ChatMessage }) {
  const { ask, uploadCvChat } = useApp();

  if (m.role === "file") {
    return (
      <div className="msg flex justify-end">
        <div className="fmsg">
          <span className="fi">
            <Icon name="file" size={18} stroke="#fff" strokeWidth={1.8} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{m.file}</div>
            {m.state === "up" ? (
              <div className="bar mt-2">
                <i />
              </div>
            ) : (
              <div className="mt-0.5 text-xs text-sub-dark">{m.size} · Đã gửi</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (m.role === "user") {
    return (
      <div className="msg flex justify-end">
        <div className="max-w-[260px] rounded-[16px_4px_16px_16px] bg-navy px-3.5 py-2.5 text-sm leading-normal text-white">{m.text}</div>
      </div>
    );
  }

  return (
    <div className="msg flex items-start gap-2">
      <Avatar />
      <div className="flex max-w-[270px] flex-col gap-2">
        <div className="whitespace-pre-line rounded-[4px_16px_16px_16px] bg-line-soft px-3.5 py-2.5 text-sm leading-normal">{m.text}</div>
        {m.jobs?.map((id, i) => {
          const j = getJob(id);
          if (!j) return null;
          const match = m.match?.[id];
          return (
            <Link
              key={id}
              href={`/viec-lam/${id}`}
              className="lift msg flex items-center gap-2.5 rounded-xl border border-line bg-white p-2 text-left"
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <Image src={j.img} alt="" width={44} height={44} className="size-11 rounded-[10px] object-cover" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold">{j.title}</div>
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  {j.loc}
                  {match && <span className="match">{match}% phù hợp</span>}
                </div>
              </div>
              <span className="text-[13px] font-semibold text-orange-ink">Xem</span>
            </Link>
          );
        })}
        {m.pool && <TalentPoolCard />}
        {m.upload && (
          <button type="button" className="tap cv-up-chat msg" onClick={uploadCvChat}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-white">
              <Icon name="upload" size={20} stroke="#F37021" strokeWidth={1.9} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-orange-ink">Tải CV lên</span>
              <span className="block text-xs text-label">PDF, DOCX · tối đa 5MB</span>
            </span>
          </button>
        )}
        {!!m.replies?.length && (
          <div className="flex flex-wrap gap-1.5">
            {m.replies.map((r, i) => (
              <button
                key={r}
                type="button"
                className="chip tap msg !h-auto !px-3 !py-[7px] !text-[13px] text-title"
                style={{ animationDelay: `${0.4 + i * 0.08}s` }}
                onClick={() => ask(r, replyKind(r))}
              >
                {r}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function CamieWidget() {
  const path = usePagePath();
  const { camie, openCamie, closeCamie, setCamieView, newCamieChat, ask, uploadCvChat, toast, teaserGone, dismissTeaser, overlayOpen } = useApp();
  const [input, setInput] = useState("");
  const [full, setFull] = useState(false);
  // Closing Camie always brings it back as the small panel next time.
  if (full && !camie.open) setFull(false);
  const [teaserFor, setTeaserFor] = useState<string | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const isSuccess = path.endsWith("/ung-tuyen-thanh-cong");
  const isDetail = path.startsWith("/viec-lam/") && !isSuccess;

  // Teaser bubble on job pages, after a short pause.
  useEffect(() => {
    if (!isDetail || teaserGone) return;
    const t = setTimeout(() => setTeaserFor(path), 1600);
    return () => clearTimeout(t);
  }, [isDetail, teaserGone, path]);
  const teaser = teaserFor === path;

  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [camie.msgs, camie.typing, camie.view, full]);

  // Full screen: Esc shrinks back to the panel, and the page behind stops scrolling.
  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFull(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [full]);

  const firstQuestion = camie.msgs.find((m) => m.role === "user" || m.role === "file");
  const chatTitle = firstQuestion ? (firstQuestion.role === "file" ? `Gửi CV · ${firstQuestion.file}` : firstQuestion.text) : "";

  const send = () => {
    const t = input.trim();
    if (!t) return;
    setInput("");
    ask(t);
  };

  const showLauncher = !camie.open && !overlayOpen && !isSuccess;
  // On phones the job page has a sticky "Ứng tuyển ngay" bar, so lift the launcher above it.
  const lift = isDetail ? "max-md:!bottom-[94px]" : "max-md:!bottom-5";

  return (
    <>
      {showLauncher && (
        <>
          {teaser && !teaserGone && (
            <div className={`teaser md:!right-6 md:!bottom-[100px] md:!w-[280px] ${isDetail ? "max-md:!bottom-[162px]" : "max-md:!bottom-[88px]"}`}>
              <button type="button" className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-line-soft" aria-label="Ẩn gợi ý" onClick={dismissTeaser}>
                <Icon name="close" size={11} stroke="#686B78" strokeWidth={2.6} />
              </button>
              <button type="button" className="text-left" onClick={() => ask("Cho mình hỏi về vị trí này", "job")}>
                <div className="text-[15px] font-semibold max-md:text-sm">Hỏi Camie về vị trí này</div>
                <div className="mt-0.5 text-[13px] text-muted max-md:text-xs">Lương, yêu cầu, quy trình phỏng vấn…</div>
              </button>
            </div>
          )}
          <button type="button" className={`launcher md:!right-6 md:!bottom-6 md:!size-[60px] ${lift}`} aria-label="Mở trợ lý Camie" onClick={() => openCamie()}>
            <Image src={IMG.camie} alt="" width={60} height={60} className="size-[calc(100%-4px)] rounded-full bg-white" />
            {isDetail && !teaserGone && <span className="badge">1</span>}
          </button>
        </>
      )}

      {camie.open && (
        <>
          <div className={`wpanel ${full ? "full" : ""} ${camie.closing ? "out" : ""}`} role="dialog" aria-label="Trợ lý Camie" aria-modal={full || undefined}>
            {full && (
              <aside className="wf-side" aria-label="Cuộc trò chuyện với Camie">
                <button type="button" className="tap wf-back" onClick={() => setFull(false)}>
                  <Icon name="arrowLeft" size={16} strokeWidth={2} />
                  Quay lại trang
                </button>
                <div className="wf-brand">
                  <Image src={IMG.camie} alt="" width={40} height={40} />
                  <span>
                    <b>Camie</b>
                    <small>Trợ lý tuyển dụng SHB</small>
                  </span>
                </div>
                <button type="button" className="tap wf-new" onClick={newCamieChat}>
                  <Icon name="plus" size={16} stroke="#fff" strokeWidth={2.4} />
                  Cuộc trò chuyện mới
                </button>
                {chatTitle && (
                  <>
                    <div className="wf-h">Gần đây</div>
                    <div className="wf-list">
                      <button type="button" className={`wf-item ${camie.view === "chat" ? "on" : ""}`} onClick={() => setCamieView("chat")}>
                        <Icon name="chat" size={16} stroke="currentColor" strokeWidth={1.9} />
                        <span className="min-w-0">
                          <b>{chatTitle}</b>
                          <small>Hôm nay · {camie.msgs.length} tin nhắn</small>
                        </span>
                      </button>
                    </div>
                  </>
                )}
                <div className="wf-h">Câu hỏi gợi ý</div>
                <div className="wf-list">
                  {TOPICS.map((t) => (
                    <button key={t.label} type="button" className="wf-q" onClick={() => ask(t.label, t.kind)}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <div className="wf-foot">
                  Cần hỗ trợ trực tiếp?{" "}
                  <button type="button" onClick={() => toast("Hotline *6688 · tuyendung@shb.com.vn")}>
                    Liên hệ tuyển dụng
                  </button>
                </div>
              </aside>
            )}
            <div className="flex items-center gap-2.5 bg-[linear-gradient(135deg,var(--camie-a),var(--camie-b))] px-3.5 py-4 text-white">
              {camie.view === "chat" && (
                <button type="button" className="tap flex size-9 items-center justify-center" aria-label="Quay lại" onClick={() => setCamieView("home")}>
                  <Icon name="chevronLeft" size={20} />
                </button>
              )}
              <span className="relative">
                <Image src={IMG.camie} alt="" width={40} height={40} className="block size-10 rounded-full bg-white" />
                <i className="absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-white bg-success" />
              </span>
              <div className="flex-1">
                <div className="font-semibold">Camie</div>
                <div className="text-xs text-sub-dark">{camie.typing ? "Đang soạn tin…" : "Trợ lý tuyển dụng SHB · Trả lời ngay"}</div>
              </div>
              <button
                type="button"
                className="tap wp-hbtn max-md:!hidden"
                aria-label={full ? "Thu nhỏ cửa sổ Camie" : "Mở rộng Camie toàn màn hình"}
                title={full ? "Thu nhỏ (Esc)" : "Mở rộng"}
                onClick={() => setFull((f) => !f)}
              >
                <Icon name={full ? "collapse" : "expand"} size={18} strokeWidth={2} />
              </button>
              <button type="button" className="tap wp-hbtn" aria-label="Đóng Camie" title="Đóng" onClick={closeCamie}>
                <Icon name={full ? "close" : "chevronDown"} size={20} />
              </button>
            </div>

            {camie.view === "home" ? (
              <div className="wp-body flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                <div className="rise flex items-end gap-3 rounded-[18px] bg-navy-soft p-[12px_16px_12px_12px]">
                  <Image className="mascot-float h-[102px] w-[78px] object-contain" src={IMG.mascot} alt="Camie" width={78} height={102} />
                  <div>
                    <div className="text-lg font-bold text-title">Xin chào! Mình là Camie</div>
                    <div className="mt-1 text-[13px] leading-normal text-muted">Mình giúp bạn tìm việc, giải đáp quy trình và đãi ngộ tại SHB.</div>
                  </div>
                </div>
                <div className="text-[11px] font-bold tracking-[.6px] text-label">BẠN MUỐN HỎI GÌ?</div>
                {TOPICS.map((t, i) => (
                  <button
                    key={t.label}
                    type="button"
                    className="tap lift rise flex items-center gap-3 rounded-[14px] border border-line bg-white p-[10px_12px] text-left"
                    style={{ animationDelay: `${0.1 + i * 0.06}s` }}
                    onClick={() => ask(t.label, t.kind)}
                  >
                    <span className="flex size-8 items-center justify-center rounded-[9px] bg-orange-soft">
                      <Icon name={t.icon} size={16} stroke="#F37021" />
                    </span>
                    <span className="flex-1 text-sm font-medium">{t.label}</span>
                    <Icon name="chevronRight" size={16} stroke="#8A8DA0" />
                  </button>
                ))}
              </div>
            ) : (
              <div ref={chatRef} className="wp-body flex flex-1 flex-col overflow-y-auto p-4" aria-live="polite">
                <div className="mt-auto flex flex-col gap-3">
                  {camie.msgs.map((m) => (
                    <Message key={m.id} m={m} />
                  ))}
                  {camie.typing && (
                    <div className="msg flex items-center gap-2">
                      <Avatar />
                      <div className="typing flex gap-1 rounded-[4px_16px_16px_16px] bg-line-soft px-3.5 py-3">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <form
              className="wp-form border-t border-line-soft p-[10px_12px_14px]"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <div className="flex items-center gap-2 rounded-full border border-line p-[5px_5px_5px_6px]">
                <button type="button" className="tap chat-clip" aria-label="Đính kèm CV" onClick={uploadCvChat}>
                  <Icon name="paperclip" size={20} stroke="#686B78" strokeWidth={1.9} />
                </button>
                <label htmlFor="camie-input" className="sr">
                  Câu hỏi cho Camie
                </label>
                <input
                  id="camie-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Hỏi Camie bất cứ điều gì…"
                  autoComplete="off"
                  className="min-w-0 flex-1 border-0 text-[15px] outline-none"
                />
                <button type="submit" className="tap flex size-10 items-center justify-center rounded-full transition-colors" aria-label="Gửi" style={{ background: input ? "#F37021" : "#C9CBD6" }}>
                  <Icon name="arrowRight" size={18} stroke="#fff" strokeWidth={2.2} />
                </button>
              </div>
              <div className="mt-1.5 text-center text-[11px] text-label">
                Camie là trợ lý AI, có thể chưa chính xác.{" "}
                <button type="button" className="text-[11px] text-orange-ink underline" onClick={() => toast("Hotline *6688 · tuyendung@shb.com.vn")}>
                  Liên hệ tuyển dụng
                </button>
              </div>
            </form>
          </div>
          <button type="button" className="launcher close wp-launch-x max-md:!hidden md:!right-6 md:!bottom-6 md:!size-[60px]" aria-label="Đóng Camie" onClick={closeCamie}>
            <Icon name="close" size={24} stroke="#fff" strokeWidth={2.2} />
          </button>
        </>
      )}
    </>
  );
}
