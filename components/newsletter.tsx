"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import { RE } from "@/lib/data";

/** Email field + "Đăng ký" button with inline error and success states. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const invalid = tried && !RE.email.test(email.trim());

  const submit = () => {
    if (busy) return;
    if (!RE.email.test(email.trim())) {
      setTried(true);
      return;
    }
    setTried(false);
    setBusy(true);
    // TODO: connect to the newsletter API.
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 900);
  };

  if (done) {
    return (
      <div className="nl-side">
        <div className="nl-done" role="status">
          <span className="nl-ok">
            <Icon name="checkBold" size={16} stroke="#fff" strokeWidth={2.8} />
          </span>
          <div>
            <b>Đăng ký thành công!</b>
            <div className="nl-done-sub">Bản tin đầu tiên sẽ gửi tới {email} vào thứ Hai tới.</div>
            <button
              type="button"
              className="nl-undo"
              onClick={() => {
                setDone(false);
                setEmail("");
              }}
            >
              Đổi email khác
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nl-side">
      <form
        className={`nl-form ${invalid ? "err" : ""}`}
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        noValidate
      >
        <span className="nl-ic">
          <Icon name="envelope" size={20} strokeWidth={1.9} />
        </span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email của bạn" aria-label="Email nhận bản tin" autoComplete="email" aria-invalid={invalid} />
        <button type="submit" className="tap btn-primary nl-btn">
          {busy ? "Đang đăng ký…" : "Đăng ký"}
        </button>
      </form>
      {invalid && <div className="nl-err">Email chưa đúng định dạng, ví dụ: ten@gmail.com</div>}
    </div>
  );
}

/** Light "BẢN TIN VIỆC LÀM" banner that closes the inner pages. */
export function NewsletterBanner() {
  return (
    <section className="nlb-sec">
      <div className="wrap">
        <div className="nlb rise">
          <div className="flex items-center gap-3 md:contents">
            <span className="nlb-ic">
              <span className="nlb-letter" />
              <Icon name="envelope" size={24} strokeWidth={1.9} />
            </span>
            <div className="nlb-copy">
              <span className="nlb-kick">BẢN TIN VIỆC LÀM</span>
              <h2 className="nlb-title">Đừng bỏ lỡ cơ hội tiếp theo</h2>
              <p className="nlb-sub max-md:hidden">Việc làm mới và phù hợp gửi tới hộp thư mỗi thứ Hai. Huỷ bất cứ lúc nào.</p>
            </div>
          </div>
          <p className="nlb-sub md:hidden">Việc làm mới và phù hợp gửi tới hộp thư mỗi thứ Hai. Huỷ bất cứ lúc nào.</p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
