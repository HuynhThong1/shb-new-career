"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NewsletterForm } from "@/components/newsletter";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { FOOTER_COLS, IMG } from "@/lib/data";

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

export function Footer() {
  const { toast } = useApp();
  const [open, setOpen] = useState<Record<number, boolean>>({});

  return (
    <footer className="bg-navy-deep text-white md:pt-16 md:pb-8 max-md:px-4 max-md:pt-6 max-md:pb-[100px]">
      {/* desktop columns */}
      <div className="wrap foot-grid max-md:hidden">
        <div className="foot-col">
          <Image src={IMG.logo} alt="SHB" width={120} height={48} className="h-12 w-max rounded-[10px] bg-white px-4 py-1.5" />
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

      {/* phone: logo + accordions */}
      <div className="md:hidden">
        <Image src={IMG.logo} alt="SHB" width={85} height={34} className="h-[34px] w-auto rounded-lg bg-white px-2.5 py-1" />
        <div className="mt-3 text-xs text-lavender">Ngân hàng TMCP Sài Gòn – Hà Nội (SHB) · {CONTACT}</div>
        {FOOTER_COLS.map((c, i) => (
          <div key={c.t} className="border-b border-white/15">
            <button type="button" className="flex w-full items-center justify-between py-3.5 text-sm font-semibold" aria-expanded={!!open[i]} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
              {c.t}
              <Icon name="chevronDown" size={18} className={`chev ${open[i] ? "open" : ""}`} />
            </button>
            <div className={`acc-body ${open[i] ? "open" : ""}`}>
              <div>
                <div className="flex flex-col items-start pb-2.5 text-[13px] leading-[2.2]">
                  {c.links.map((l) => (
                    <FooterLink key={l.label} {...l} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="wrap max-md:!w-full">
        <div className="nl rise">
          <div className="nl-copy">
            <div className="nl-title">
              <Icon name="envelope" size={18} stroke="#FFB880" strokeWidth={1.9} />
              Nhận việc làm mới qua email
            </div>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="wrap flex justify-between border-t border-white/15 pt-6 text-[13px] text-[#9A9BC4] max-md:hidden">
        <span>© 2026 SHB. Bảo lưu mọi quyền.</span>
        <span>
          <button type="button" className="fl !inline !text-[#9A9BC4]" onClick={() => toast("Điều khoản sử dụng – trang mẫu")}>
            Điều khoản sử dụng
          </button>
          {" · "}
          <button type="button" className="fl !inline !text-[#9A9BC4]" onClick={() => toast("Chính sách bảo mật – trang mẫu")}>
            Chính sách bảo mật
          </button>
        </span>
      </div>
      <div className="mt-3.5 text-[11px] text-[#9A9BC4] md:hidden">
        © 2026 SHB ·{" "}
        <button type="button" className="text-[11px]" onClick={() => toast("Điều khoản sử dụng – trang mẫu")}>
          Điều khoản
        </button>{" "}
        ·{" "}
        <button type="button" className="text-[11px]" onClick={() => toast("Chính sách bảo mật – trang mẫu")}>
          Bảo mật
        </button>
      </div>
    </footer>
  );
}
