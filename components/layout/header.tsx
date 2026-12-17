"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { IMG, NAV } from "@/lib/data";

/**
 * Global header (design: "Ấm áp SHB").
 * - Trang chủ: trong suốt ở đầu trang (hero nền sáng), chuyển nền trắng khi cuộn > 30px.
 * - Trang khác: luôn nền trắng.
 * - Ẩn khi cuộn xuống, hiện lại khi cuộn lên.
 * - ≤ 900px: nav ngang → nút hamburger + menu thả xuống (.mnav). Chọn mục thì menu đóng.
 * Logo SVG có width/height cố định để không nhảy layout khi tải.
 */
export function Header() {
  const path = usePathname();
  const { ask, toast, camie, overlayOpen } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Menu nhớ đường dẫn lúc mở → tự đóng khi chuyển trang (kể cả nút Back).
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const menu = menuAt === path;
  const setMenu = (open: boolean | ((m: boolean) => boolean)) => setMenuAt((typeof open === "function" ? open(menu) : open) ? path : null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const ly = lastY.current;
      lastY.current = y;
      setScrolled(y > 30);
      setHidden((h) => (y > 240 && y > ly + 4 ? true : y < ly - 4 ? false : h));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const askCv = () => ask("Mình muốn gửi CV để nhận gợi ý", "cv");
  const lang = () => toast("Phiên bản English sắp ra mắt");
  const solid = path !== "/" || scrolled || menu;
  const hide = hidden && !menu && !camie.open && !overlayOpen;
  if (path.endsWith("/ung-tuyen-thanh-cong")) return null;

  return (
    <header className={`hdr header-bar ${solid ? "solid" : ""} ${hide ? "hide" : ""}`}>
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/" className="tap" aria-label="Trang chủ SHB">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo, kích thước cố định */}
          <img width={140} height={40} src={IMG.logo} alt="SHB" className="block h-10 w-[140px] max-w-none flex-none" />
        </Link>
        <nav className="hdr-nav flex gap-8" aria-label="Điều hướng chính">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className={`navlink ${n.match(path) ? "on" : ""}`} aria-current={n.match(path) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hdr-right flex items-center gap-6 text-navy">
          <button type="button" className="tap hdr-lang flex items-center gap-1 text-[15px] font-semibold text-navy" onClick={lang}>
            VI
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#32327F" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <button type="button" className="tap btn-cta magnet" onClick={askCv}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F37021" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
            </svg>
            <span className="cv-txt">Gửi CV nhanh</span>
          </button>
          <button type="button" className="tap hdr-burger" onClick={() => setMenu((m) => !m)} aria-label={menu ? "Đóng menu" : "Mở menu"} aria-expanded={menu} aria-controls="mnav">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#32327F" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path className="hb1" d="M4 7h16" />
              <path className="hb2" d="M4 12h16" />
              <path className="hb3" d="M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      {menu && (
        <>
          <button type="button" className="mnav-bg" onClick={() => setMenu(false)} aria-label="Đóng menu" />
          <div className="mnav" id="mnav" role="menu">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} role="menuitem" className={`mnav-item ${n.match(path) ? "on" : ""}`} onClick={() => setMenu(false)}>
                {n.label}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            ))}
            <div className="mnav-foot">
              <button type="button" className="tap mnav-lang" onClick={lang}>
                Ngôn ngữ: VI
              </button>
              <button
                type="button"
                className="tap btn-primary mnav-cv"
                onClick={() => {
                  setMenu(false);
                  askCv();
                }}
              >
                Gửi CV nhanh
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
