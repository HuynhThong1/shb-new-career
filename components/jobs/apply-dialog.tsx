"use client";

import { useVersionRouter } from "@/components/version/vlink";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/components/providers/app-provider";
import { Icon, type IconName } from "@/components/ui/icons";
import { cleanPhone, RE, type Job } from "@/lib/data";

type CvState = 0 | 1 | 2; // none | uploading | uploaded

function Field({ id, label, icon, error, errorText, help, children }: { id: string; label: string; icon: IconName; error: boolean; errorText: string; help?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flabel" htmlFor={id}>
        {label}
      </label>
      <div className={`inp ${error ? "err" : ""}`}>
        <Icon name={icon} size={18} stroke="#686B78" strokeWidth={1.8} />
        {children}
      </div>
      {error ? <div className="ferr">{errorText}</div> : help && <div className="fhelp">{help}</div>}
    </div>
  );
}

function CvFile({ action, onAction }: { action: string; onAction: () => void }) {
  return (
    <div className="cvcard rise-now">
      <span className="ficon">
        <Icon name="file" size={20} stroke="#11131B" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[15px] font-semibold">NguyenVanA_CV.pdf</div>
        <div className="mt-0.5 text-xs text-success">1,2 MB · Tải lên thành công</div>
      </div>
      <button type="button" className="text-sm font-semibold text-orange-ink" onClick={onAction}>
        {action}
      </button>
    </div>
  );
}

/**
 * Two-step application: details + CV, then review & consent.
 * Centered dialog on desktop, bottom sheet on phones.
 */
export function ApplyDialog({ job, cvPreloaded = false, onClose }: { job: Job; cvPreloaded?: boolean; onClose: () => void }) {
  const router = useVersionRouter();
  const { setOverlayOpen } = useApp();
  const [closing, setClosing] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [back, setBack] = useState(false);
  const [tried, setTried] = useState(false);
  const [tried2, setTried2] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", email: "", cover: "" });
  const [cv, setCv] = useState<CvState>(cvPreloaded ? 2 : 0);
  const [consent, setConsent] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Mounted only while open (fresh state each time); lock the page behind it.
  useEffect(() => {
    setOverlayOpen(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setOverlayOpen(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const err = {
    name: !f.name.trim(),
    phone: !RE.phone.test(cleanPhone(f.phone)),
    email: !/^\S+@\S+\.\S+$/.test(f.email.trim()),
    cv: cv !== 2,
  };
  const show = (k: keyof typeof err) => tried && err[k];

  function close() {
    setClosing(true);
    setTimeout(onClose, 240);
  }
  const next = () => {
    if (Object.values(err).some(Boolean)) {
      setTried(true);
      return;
    }
    setStep(2);
    setBack(false);
    setTried2(false);
  };
  const prev = () => {
    setStep(1);
    setBack(true);
  };
  const upload = () => {
    setCv(1);
    setTimeout(() => setCv(2), 1350);
  };
  const submit = () => {
    if (submitting) return;
    if (!consent) {
      setTried2(true);
      return;
    }
    setSubmitting(true);
    // TODO: post the application to the ATS.
    setTimeout(() => {
      setClosing(true);
      setTimeout(() => router.push(`/viec-lam/${job.id}/ung-tuyen-thanh-cong`), 240);
    }, 1300);
  };
  const anim = step === 2 ? "stA" : back ? "stB" : "";
  const review: [string, string, IconName][] = [
    ["Vị trí ứng tuyển", job.title, "brief"],
    ["Họ và tên", f.name, "user"],
    ["Email", f.email, "mail"],
  ];

  // Portalled to <body> so page transitions/transforms never offset the fixed dialog.
  return createPortal(
    <>
      <button type="button" className={`backdrop ${closing ? "out" : ""}`} aria-label="Đóng ứng tuyển" onClick={close} />
      <div
        className={`modal as-sheet flex flex-col overflow-hidden ${closing ? "out" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-title"
        style={{ width: 720, maxWidth: "calc(100% - 48px)", maxHeight: "calc(100% - 48px)" }}
      >
        <div className="flex justify-center pt-2 md:hidden">
          <i className="h-1 w-10 rounded-sm bg-[#D5D6DF]" />
        </div>
        <div className="ap-head px-7 pt-6 pb-4 max-md:px-4 max-md:pt-3.5 max-md:pb-3">
          <div className="min-w-0">
            <div id="apply-title" className="ap-title text-xl max-md:text-[17px]">
              Ứng tuyển: {job.title}
            </div>
            <div className="ap-sub">
              {job.unit} · {job.loc}
            </div>
          </div>
          <button type="button" className="tap ap-x" aria-label="Đóng" onClick={close}>
            <Icon name="close" size={18} stroke="#11131B" />
          </button>
        </div>

        <div className="px-7 pt-5 max-md:px-4 max-md:pt-3.5">
          <div className="stepper">
            <span className={`st-dot ${step === 2 ? "done" : "on"}`}>{step === 2 ? <Icon name="check" size={14} stroke="#fff" strokeWidth={2.6} /> : 1}</span>
            <span className="st-lbl">Thông tin &amp; CV</span>
            <i className="st-line">
              <i style={{ width: step === 2 ? "100%" : "0%" }} />
            </i>
            <span className={`st-dot ${step === 2 ? "on" : "todo"}`}>2</span>
            <span className={`st-lbl ${step === 2 ? "on" : "todo"}`}>Xác nhận &amp; gửi</span>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-7 pt-5 pb-6 max-md:px-4 max-md:pt-4 max-md:pb-5">
          {step === 1 ? (
            <div className={`flex flex-col gap-[18px] ${anim}`}>
              <div className="grid grid-cols-2 gap-3">
                <Field id="ap-name" label="Họ và tên *" icon="user" error={show("name")} errorText="Vui lòng nhập họ tên">
                  <input id="ap-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Nguyễn Văn A" autoComplete="name" />
                </Field>
                <Field id="ap-phone" label="Số điện thoại *" icon="phone" error={show("phone")} errorText="Số điện thoại gồm 10 chữ số">
                  <input id="ap-phone" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="Nhập số điện thoại" inputMode="tel" autoComplete="tel" />
                </Field>
              </div>
              <Field id="ap-email" label="Email *" icon="mail" error={show("email")} errorText="Email chưa đúng định dạng" help="SHB sẽ gửi thông báo kết quả qua email này">
                <input id="ap-email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="email@vidu.com" autoComplete="email" />
              </Field>

              <div>
                <div className="flabel">CV của bạn *</div>
                {cv === 0 && (
                  <>
                    <button type="button" className={`tap cv-drop ${show("cv") ? "err" : ""}`} onClick={upload}>
                      <Icon name="upload" size={26} stroke="#F37021" strokeWidth={1.8} />
                      <span className="font-semibold text-orange-ink">
                        <span className="max-md:hidden">Kéo thả hoặc bấm để tải CV lên</span>
                        <span className="md:hidden">Tải CV lên</span>
                      </span>
                      <span className="text-xs text-label">PDF, DOCX · tối đa 5MB</span>
                    </button>
                    {show("cv") && <div className="ferr">Vui lòng tải CV lên</div>}
                  </>
                )}
                {cv === 1 && (
                  <div className="cvcard">
                    <span className="ficon">
                      <Icon name="file" size={20} stroke="#11131B" strokeWidth={1.8} />
                    </span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm">
                        <b className="font-semibold">NguyenVanA_CV.pdf</b>
                        <span className="text-label">Đang tải…</span>
                      </div>
                      <div className="bar mt-2.5">
                        <i />
                      </div>
                    </div>
                  </div>
                )}
                {cv === 2 && <CvFile action="Thay tệp" onAction={() => setCv(0)} />}
              </div>

              <div>
                <label className="flabel" htmlFor="ap-cover">
                  Thư giới thiệu (không bắt buộc)
                </label>
                <div className="inp ta">
                  <textarea
                    id="ap-cover"
                    value={f.cover}
                    onChange={(e) => setF({ ...f, cover: e.target.value.slice(0, 1000) })}
                    maxLength={1000}
                    placeholder="Chia sẻ ngắn gọn vì sao bạn phù hợp với vị trí này…"
                  />
                </div>
                <div className="fhelp flex justify-between">
                  <span>Tối đa 1.000 ký tự</span>
                  <span>{f.cover.length}/1.000</span>
                </div>
              </div>
            </div>
          ) : (
            <div className={`flex flex-col gap-4 ${anim}`}>
              <div className="review">
                <div className="text-lg font-bold text-ink max-md:text-base">Kiểm tra lại thông tin</div>
                <div className="rv-grid grid-cols-2 max-md:grid-cols-1">
                  {review.map(([l, v, icon]) => (
                    <div key={l} className="rv-item">
                      <span className="ficon !size-10">
                        <Icon name={icon} size={18} stroke="#11131B" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <div className="l">{l}</div>
                        <div className="v">{v}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <CvFile action="Thay tệp" onAction={prev} />
                </div>
              </div>
              <label className={`chk ${tried2 && !consent ? "err" : ""}`}>
                <input type="checkbox" checked={consent} onChange={() => setConsent(!consent)} />
                Tôi đồng ý với Chính sách bảo mật và cho phép SHB xử lý dữ liệu cá nhân cho mục đích tuyển dụng.
              </label>
              <label className="chk">
                <input type="checkbox" checked={alerts} onChange={() => setAlerts(!alerts)} />
                Nhận thông báo việc làm phù hợp qua email
              </label>
            </div>
          )}
        </div>

        <div className="ap-foot px-7 py-4 max-md:px-4 max-md:pt-3">
          {step === 1 ? (
            <>
              <button type="button" className="tap ap-btn ghost" onClick={close}>
                Hủy
              </button>
              <button type="button" className="tap ap-btn primary" onClick={next}>
                Tiếp tục
                <Icon name="arrowRight" size={18} stroke="#fff" />
              </button>
            </>
          ) : (
            <>
              <button type="button" className="tap ap-btn ghost" onClick={prev}>
                Quay lại
              </button>
              <button type="button" className="tap ap-btn primary" onClick={submit} aria-busy={submitting}>
                {submitting && <i className="spin" />}
                {submitting ? "Đang gửi hồ sơ…" : "Gửi hồ sơ"}
                {!submitting && <Icon name="arrowRight" size={18} stroke="#fff" />}
              </button>
            </>
          )}
        </div>
      </div>
    </>,
    document.body,
  );
}
