"use client";

import Link from "@/components/version/vlink";
import { useState } from "react";
import { ConsentBox } from "@/components/ui/consent-box";
import { Icon, SuccessMark, type IconName } from "@/components/ui/icons";
import { cleanPhone, RE } from "@/lib/data";

type Key = "name" | "dob" | "phone" | "email" | "gender" | "addr" | "job";
const EMPTY: Record<Key, string> = { name: "", dob: "", phone: "", email: "", gender: "", addr: "", job: "" };

const MSG = {
  name: "Vui lòng nhập họ và tên",
  dob: "Nhập ngày sinh theo dạng DD/MM/YYYY",
  phone: "Số điện thoại chưa đúng (10 số)",
  email: "Email chưa đúng định dạng",
  gender: "Vui lòng chọn giới tính",
  addr: "Vui lòng nhập địa chỉ",
};

const INPUTS: { key: Exclude<Key, "gender" | "job">; label: string; icon: IconName; type: string; placeholder: string; autoComplete?: string; inputMode?: "numeric" }[] = [
  { key: "name", label: "Họ và tên ứng viên", icon: "user", type: "text", placeholder: "Nhập họ và tên", autoComplete: "name" },
  { key: "dob", label: "Ngày tháng năm sinh", icon: "calendarAlt", type: "text", placeholder: "DD/MM/YYYY", inputMode: "numeric" },
  { key: "phone", label: "Số điện thoại", icon: "phone", type: "tel", placeholder: "Nhập số điện thoại", autoComplete: "tel" },
  { key: "email", label: "Email", icon: "mail", type: "email", placeholder: "Nhập email", autoComplete: "email" },
];

const Req = () => <span className="text-danger">*</span>;

/** "Gửi hồ sơ vào kho ứng viên SHB" – general application without a specific job. */
export function TalentPoolForm() {
  const [v, setV] = useState(EMPTY);
  const [cv, setCv] = useState<0 | 1 | 2>(0);
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const err = {
    name: !v.name.trim(),
    dob: !RE.dob.test(v.dob.trim()),
    phone: !RE.phone.test(cleanPhone(v.phone)),
    email: !RE.email.test(v.email.trim()),
    gender: !v.gender,
    addr: !v.addr.trim(),
    cv: cv !== 2,
    consent: !consent,
  };
  const show = (k: keyof typeof err) => tried && err[k];
  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV((o) => ({ ...o, [k]: e.target.value }));

  const submit = () => {
    if (busy) return;
    if (Object.values(err).some(Boolean)) {
      setTried(true);
      return;
    }
    setBusy(true);
    // TODO: send to the candidate pool API.
    setTimeout(() => {
      setBusy(false);
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };
  const reset = () => {
    setV(EMPTY);
    setCv(0);
    setTried(false);
    setConsent(false);
  };

  if (done) {
    return (
      <div className="pf-done rise">
        <SuccessMark />
        <h2>Đã gửi thông tin!</h2>
        <p>
          Cảm ơn {v.name.trim().split(" ").pop() || "bạn"}. SHB đã lưu hồ sơ của bạn và sẽ liên hệ qua {v.email} khi có vị trí phù hợp.
        </p>
        <div className="pf-actions justify-center">
          <Link href="/" className="tap btn-outline !h-12 justify-center">
            Về trang chủ
          </Link>
          <Link href="/viec-lam" className="tap btn-primary">
            Xem việc làm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      className="pf-card rise"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="pf-sec">Thông tin cơ bản</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-[18px] max-md:grid-cols-1 max-md:gap-4">
        {INPUTS.map((f) => (
          <div key={f.key}>
            <label className="flabel" htmlFor={`pf-${f.key}`}>
              {f.label} <Req />
            </label>
            <div className={`inp ${show(f.key) ? "err" : ""}`}>
              <Icon name={f.icon} size={18} stroke="#686B78" strokeWidth={1.8} />
              <input
                id={`pf-${f.key}`}
                type={f.type}
                value={v[f.key]}
                onChange={set(f.key)}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                inputMode={f.inputMode}
                aria-invalid={show(f.key)}
              />
            </div>
            {show(f.key) && <div className="ferr">{MSG[f.key]}</div>}
          </div>
        ))}
        <div>
          <label className="flabel" htmlFor="pf-gender">
            Giới tính <Req />
          </label>
          <div className={`inp ${show("gender") ? "err" : ""}`}>
            <Icon name="gender" size={18} stroke="#686B78" strokeWidth={1.8} />
            <select id="pf-gender" value={v.gender} onChange={set("gender")}>
              <option value="">Chọn giới tính</option>
              <option value="Nữ">Nữ</option>
              <option value="Nam">Nam</option>
            </select>
            <Icon name="chevronDown" size={18} stroke="#11131B" />
          </div>
          {show("gender") && <div className="ferr">{MSG.gender}</div>}
        </div>
        <div>
          <label className="flabel" htmlFor="pf-addr">
            Địa chỉ <Req />
          </label>
          <div className={`inp ${show("addr") ? "err" : ""}`}>
            <Icon name="pin" size={18} stroke="#686B78" strokeWidth={1.8} />
            <input id="pf-addr" value={v.addr} onChange={set("addr")} placeholder="Nhập địa chỉ" autoComplete="street-address" />
          </div>
          {show("addr") && <div className="ferr">{MSG.addr}</div>}
        </div>
        <div className="col-span-full">
          <label className="flabel" htmlFor="pf-job">
            Công việc ứng tuyển <span className="pf-opt">(không bắt buộc)</span>
          </label>
          <div className="inp ta">
            <textarea id="pf-job" value={v.job} onChange={set("job")} maxLength={500} placeholder="Vị trí hoặc lĩnh vực bạn quan tâm, ví dụ: Giao dịch viên, Chuyên viên CNTT…" />
          </div>
        </div>
        <div className="col-span-full">
          <div className="flabel">
            CV <Req />
          </div>
          {cv === 0 ? (
            <button
              type="button"
              className={`tap pf-drop ${show("cv") ? "err" : ""}`}
              onClick={() => {
                setCv(1);
                setTimeout(() => setCv((c) => (c === 1 ? 2 : c)), 900);
              }}
            >
              <span className="pf-drop-ic">
                <Icon name="upload" size={22} stroke="#F37021" />
              </span>
              <span>
                <b>Tải CV lên</b>
                <small>PDF, DOC, DOCX · tối đa 5MB</small>
              </span>
            </button>
          ) : (
            <div className="pf-file">
              <span className="pf-file-ic">PDF</span>
              <div className="min-w-0 flex-1">
                <b>NguyenVanA_CV.pdf</b>
                <small>{cv === 1 ? "Đang tải lên…" : "1,2 MB · Đã tải lên"}</small>
                <div className="pf-bar">
                  <i style={{ width: cv === 2 ? "100%" : "35%" }} />
                </div>
              </div>
              <button type="button" className="tap pf-x" aria-label="Xoá tệp CV" onClick={() => setCv(0)}>
                <Icon name="close" size={16} stroke="#686B78" />
              </button>
            </div>
          )}
          {show("cv") && <div className="ferr">Vui lòng tải CV lên</div>}
        </div>
        <div className="col-span-full mt-1">
          <ConsentBox checked={consent} error={show("consent")} onToggle={() => setConsent(!consent)} className="w-full !px-3.5 !py-3 !text-[13.5px]" />
          {show("consent") && <div className="ferr">Vui lòng tích đồng ý để SHB lưu hồ sơ</div>}
        </div>
      </div>
      <div className="pf-actions">
        <button type="button" className="tap btn-outline" onClick={reset}>
          Nhập lại
        </button>
        <button type="submit" className="tap btn-primary">
          {busy ? "Đang gửi…" : "Gửi thông tin"}
        </button>
      </div>
    </form>
  );
}
