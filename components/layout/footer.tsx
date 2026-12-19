"use client";

import Link from "@/components/version/vlink";
import { useApp } from "@/components/providers/app-provider";
import { FOOTER_COLS, IMG, SOCIAL } from "@/lib/data";

const CONTACT = "Hotline *6688 · tuyendung@shb.com.vn";

function FooterLink({ label, href }: { label: string; href: string }) {
  const { openCamie, toast } = useApp();
  if (href === "#camie") {
    return (
      <button type="button" className="fl" onClick={() => openCamie("home")}>
        {label}
      </button>
    );
  }
  if (href === "#contact") {
    return (
      <button type="button" className="fl" onClick={() => toast(CONTACT)}>
        {label}
      </button>
    );
  }
  return (
    <Link href={href} className="fl">
      {label}
    </Link>
  );
}

function openSocial(url: string | null, label: string, toast: (m: string) => void) {
  if (url) window.open(url, "_blank", "noopener");
  else toast(`Mở ${label} – chờ SHB gửi link`); // TODO(SHB): link chính thức
}

/** Footer: 4 cột cao bằng nhau (desktop) → 2 cột (≤960) → 1 cột, link xếp ngang (≤767). Đã bỏ newsletter theo feedback SHB. */
export function Footer() {
  const { toast } = useApp();

  return (
    <footer className="bg-navy-deep pt-16 pb-8 text-white max-md:pb-[100px]">
      <div className="wrap foot-grid">
        <div className="foot-col">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo nền tối, kích thước cố định */}
          <img width={154} height={44} src={IMG.logoRev} alt="SHB" className="v1-only h-11 w-[154px] max-w-none flex-none self-start" />
          {/* eslint-disable-next-line @next/next/no-img-element -- V2: logo trắng trên nền cam */}
          <img width={154} height={44} src={IMG.logoWhite} alt="SHB" className="v2-only h-11 w-[154px] max-w-none flex-none self-start" />
          <div className="foot-addr">
            Ngân hàng TMCP Sài Gòn – Hà Nội (SHB)
            <br />
            77 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội
            <br />
            {CONTACT}
          </div>
        </div>
        {FOOTER_COLS.map((c) => (
          <div key={c.t} className="foot-col">
            <div className="foot-h">{c.t}</div>
            <div className="foot-links">
              {c.links.map((l) => (
                <FooterLink key={l.label} {...l} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="wrap">
        <div className="foot-social">
          <span className="foot-social-t">Kết nối cùng SHB</span>
          <div className="foot-social-ic">
            <button type="button" className="tap soc soc-fb" onClick={() => openSocial(SOCIAL.facebook, "Facebook SHB Tuyển dụng", toast)} aria-label="Facebook SHB Tuyển dụng">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z" />
              </svg>
              <span>Facebook</span>
            </button>
            <button type="button" className="tap soc soc-in" onClick={() => openSocial(SOCIAL.linkedin, "LinkedIn SHB", toast)} aria-label="LinkedIn SHB">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.9 8.6H3.8V20h3.1V8.6zM5.3 3.6a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13.5c0-3-1.6-5.1-4.4-5.1-1.5 0-2.5.8-2.9 1.6V8.6H9.9V20H13v-6c0-1.6.6-2.8 2.1-2.8 1.4 0 1.9 1.1 1.9 2.8v6h3.2v-6.5z" />
              </svg>
              <span>LinkedIn</span>
            </button>
          </div>
        </div>
      </div>

      <div className="wrap foot-bottom flex justify-between border-t border-white/15 pt-6 text-[13px] text-(--foot-muted)">
        <span>© 2026 SHB. Bảo lưu mọi quyền.</span>
        <span>
          <button type="button" className="fl !inline !text-(--foot-muted)" onClick={() => toast("Điều khoản sử dụng – trang mẫu")}>
            Điều khoản sử dụng
          </button>
          {" · "}
          <button type="button" className="fl !inline !text-(--foot-muted)" onClick={() => toast("Chính sách bảo mật – trang mẫu")}>
            Chính sách bảo mật
          </button>
        </span>
      </div>
    </footer>
  );
}
