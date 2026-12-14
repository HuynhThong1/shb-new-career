"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { IMG } from "@/lib/data";

const NAV = [
  { label: "Trang chủ", href: "/", match: (p: string) => p === "/" },
  { label: "Việc làm", href: "/viec-lam", match: (p: string) => p.startsWith("/viec-lam") },
  { label: "Về SHB", href: "/#why", match: () => false },
  { label: "Tin tức", href: "/tin-tuc", match: (p: string) => p.startsWith("/tin-tuc") },
];

/** Title + back target for the phone sub-page bar. */
function mobileBar(path: string): { title?: string; back: string; share?: boolean } | null {
  if (path === "/" || path.endsWith("/ung-tuyen-thanh-cong")) return null;
  if (path === "/viec-lam") return { title: "Việc làm tại SHB", back: "/" };
  if (path.startsWith("/viec-lam/")) return { back: "/viec-lam", share: true };
  if (path === "/tin-tuc") return { title: "Tin tức", back: "/" };
  if (path.startsWith("/tin-tuc/")) return { title: "Tin tức", back: "/tin-tuc" };
  if (path === "/kho-ung-vien") return { title: "Kho ứng viên SHB", back: "/" };
  return { back: "/" };
}

export function Header() {
  const path = usePathname();
  const router = useRouter();
  const { ask, toast, openCamie, camie, overlayOpen } = useApp();
  const isHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState<"open" | "closing" | null>(null);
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

  const closeMenu = () => {
    setMenu("closing");
    setTimeout(() => setMenu(null), 260);
  };
  const askCv = () => ask("Mình muốn gửi CV để nhận gợi ý", "cv");
  const solid = !isHome || scrolled;
  const bar = mobileBar(path);
  const isSuccess = path.endsWith("/ung-tuyen-thanh-cong");
  const hideDesktop = hidden && !camie.open && !overlayOpen;

  return (
    <>
      {/* ---------- desktop / tablet ---------- */}
      <header className={`header-bar max-md:hidden ${solid ? "solid" : ""} ${hideDesktop ? "hide" : ""}`}>
        <div className="wrap flex h-20 items-center justify-between">
          <Link href="/" className="tap" aria-label="Trang chủ SHB">
            <Image src={IMG.logo} alt="SHB" width={110} height={44} priority className="block h-11 w-auto rounded-[10px] bg-white px-[18px] py-1.5" />
          </Link>
          <nav className="flex gap-8" aria-label="Điều hướng chính">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className={`navlink ${n.match(path) ? "on" : ""}`} aria-current={n.match(path) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-6 text-white">
            <button type="button" className="tap flex items-center gap-1 text-[15px] font-semibold" onClick={() => toast("Phiên bản English sắp ra mắt")}>
              VI
              <Icon name="chevronDown" size={16} />
            </button>
            <button type="button" className="tap btn-cta magnet" onClick={askCv}>
              <Icon name="upload" size={16} />
              Gửi CV nhanh
            </button>
          </div>
        </div>
      </header>

      {/* ---------- phone ---------- */}
      {bar ? (
        <header className="sticky top-0 z-[5] flex h-[60px] items-center justify-between gap-2 border-b border-line bg-white/95 px-3 backdrop-blur-md md:hidden">
          <div className="flex min-w-0 items-center gap-2">
            <button type="button" className="tap flex size-10 items-center justify-center rounded-full" aria-label="Quay lại" onClick={() => router.push(bar.back)}>
              <Icon name="chevronLeft" size={22} stroke="#141625" />
            </button>
            {bar.title && <div className="truncate text-[17px] font-bold">{bar.title}</div>}
          </div>
          {bar.share && (
            <button type="button" className="tap flex size-10 items-center justify-center rounded-full" aria-label="Chia sẻ" onClick={() => toast("Đã sao chép liên kết")}>
              <Icon name="share" size={20} stroke="#141625" strokeWidth={1.8} />
            </button>
          )}
        </header>
      ) : isSuccess ? null : (
        <header
          className="sticky top-0 z-[5] flex h-16 items-center justify-between px-4 transition-[background-color,box-shadow] duration-300 md:hidden"
          style={{ background: scrolled ? "#2F2E79" : "transparent", boxShadow: scrolled ? "0 6px 18px -10px rgba(20,22,37,.5)" : "none" }}
        >
          <Image src={IMG.logo} alt="SHB" width={90} height={36} priority className="block h-9 w-auto rounded-lg bg-white px-3 py-[5px]" />
          <div className="flex items-center gap-2">
            <button type="button" className="tap flex h-10 items-center gap-1.5 rounded-full bg-orange px-4 text-sm font-semibold text-white" onClick={askCv}>
              Gửi CV
            </button>
            <button type="button" className="tap flex size-11 items-center justify-center rounded-full border border-white/35" aria-label="Menu" aria-expanded={!!menu} onClick={() => setMenu("open")}>
              <Icon name="menu" size={22} stroke="#fff" />
            </button>
          </div>
        </header>
      )}

      {menu && (
        <>
          <button type="button" className={`backdrop ${menu === "closing" ? "out" : ""}`} style={{ zIndex: 34 }} aria-label="Đóng menu" onClick={closeMenu} />
          <div className={`drawer ${menu === "closing" ? "out" : ""}`} role="dialog" aria-label="Menu">
            <div className="flex items-center justify-between border-b border-line-soft p-[14px_16px]">
              <Image src={IMG.logo} alt="SHB" width={75} height={30} className="h-[30px] w-auto" />
              <button type="button" className="tap flex size-10 items-center justify-center rounded-full bg-line-soft" aria-label="Đóng" onClick={closeMenu}>
                <Icon name="close" size={18} stroke="#141625" />
              </button>
            </div>
            <nav className="flex flex-col p-2">
              {[...NAV, { label: "Quy trình tuyển dụng", href: "/#process" }].map((m, i) => (
                <Link key={m.label} href={m.href} className="tap drawer-item" style={{ animationDelay: `${0.08 + i * 0.05}s` }} onClick={closeMenu}>
                  {m.label}
                  <Icon name="chevronRight" size={18} stroke="#8A8DA0" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2.5 p-4">
              <button
                type="button"
                className="tap h-12 rounded-full bg-orange font-semibold text-white"
                onClick={() => {
                  closeMenu();
                  askCv();
                }}
              >
                Gửi CV – nhận gợi ý
              </button>
              <button
                type="button"
                className="tap flex h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy font-semibold text-navy"
                onClick={() => {
                  closeMenu();
                  openCamie("home");
                }}
              >
                <Image src={IMG.camie} alt="" width={24} height={24} className="size-6 rounded-full" />
                Hỏi Camie
              </button>
              <div className="mt-1 text-center text-xs text-label">Hotline *6688 · tuyendung@shb.com.vn</div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
