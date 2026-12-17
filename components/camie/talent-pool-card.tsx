"use client";

import { useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { ConsentBox } from "@/components/ui/consent-box";
import { Icon } from "@/components/ui/icons";
import { cleanPhone, RE } from "@/lib/data";

type Field = "name" | "dob" | "email" | "phone";

const FIELDS: { key: Field; label: string; type: string; placeholder: string }[] = [
  { key: "name", label: "Họ và tên", type: "text", placeholder: "Nhập họ và tên" },
  { key: "dob", label: "Ngày sinh", type: "text", placeholder: "DD/MM/YYYY" },
  { key: "email", label: "Email", type: "email", placeholder: "Nhập email" },
  { key: "phone", label: "Số điện thoại", type: "tel", placeholder: "Nhập số điện thoại" },
];

const MSG: Record<Field, string> = {
  name: "Vui lòng nhập họ và tên",
  dob: "Nhập theo dạng DD/MM/YYYY",
  email: "Email chưa đúng định dạng",
  phone: "Số điện thoại chưa đúng (10 số)",
};

/** "Save to SHB's candidate pool" card shown in the chat after a CV upload, pre-filled from the CV. */
export function TalentPoolCard() {
  const { pushBot } = useApp();
  const [v, setV] = useState<Record<Field, string>>({ name: "Nguyễn Văn An", dob: "", email: "nguyenvanan@gmail.com", phone: "0912 345 678" });
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<"" | "saving" | "done">("");

  const errors = {
    name: !v.name.trim(),
    dob: !RE.dob.test(v.dob.trim()),
    email: !RE.email.test(v.email.trim()),
    phone: !RE.phone.test(cleanPhone(v.phone)),
    consent: !consent,
  };
  const show = (k: keyof typeof errors) => tried && errors[k];

  const submit = () => {
    if (state === "saving") return;
    if (Object.values(errors).some(Boolean)) {
      setTried(true);
      return;
    }
    setState("saving");
    setTimeout(() => {
      setState("done");
      pushBot({
        role: "bot",
        text: "Hồ sơ của bạn đã được lưu vào kho ứng viên SHB. Khi có vị trí phù hợp, đội tuyển dụng sẽ liên hệ với bạn.",
        replies: ["Ứng tuyển vị trí phù hợp nhất", "Quy trình phỏng vấn"],
      });
    }, 900);
  };

  if (state === "done") {
    return (
      <div className="tp msg">
        <div className="tp-done">
          <span className="tp-ok">
            <Icon name="checkBold" size={16} stroke="#fff" strokeWidth={3} />
          </span>
          <div>
            <b>Đã lưu hồ sơ</b>
            <small>Mã hồ sơ TP-261211-0127 · SHB sẽ liên hệ qua {v.email} khi có vị trí phù hợp.</small>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tp msg">
      <div className="tp-h">
        <span className="tp-ic">
          <Icon name="pool" size={16} stroke="#F37021" />
        </span>
        <div>
          <b>Lưu vào kho ứng viên SHB</b>
          <small>Đã điền sẵn từ CV, bạn kiểm tra lại nhé</small>
        </div>
      </div>
      {FIELDS.map((f) => (
        <div key={f.key} className="contents">
          <label className="tp-f">
            <span>{f.label}</span>
            <input type={f.type} className={show(f.key) ? "err" : ""} value={v[f.key]} placeholder={f.placeholder} onChange={(e) => setV((o) => ({ ...o, [f.key]: e.target.value }))} />
          </label>
          {show(f.key) && <div className="tp-err">{MSG[f.key]}</div>}
        </div>
      ))}
      <ConsentBox checked={consent} error={show("consent")} onToggle={() => setConsent((c) => !c)} />
      {show("consent") && <div className="tp-err">Vui lòng tích đồng ý để SHB lưu hồ sơ</div>}
      <button type="button" className={`tap tp-btn ${consent ? "" : "off"}`} onClick={submit}>
        {state === "saving" ? "Đang lưu…" : "Lưu hồ sơ"}
      </button>
      <div className="tp-note">Bạn vẫn có thể ứng tuyển ngay các vị trí ở trên.</div>
    </div>
  );
}
