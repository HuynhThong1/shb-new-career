"use client";

import { useEffect } from "react";

/**
 * Page-wide motion from the design, wired once for the whole app:
 * - `.rise`   scroll reveal (adds `data-in` when the element enters the viewport)
 * - `.tilt`   3-D tilt + glare that follows the pointer
 * - `.magnet` buttons that lean toward the pointer
 * - `.spot`   radial light that follows the pointer
 * - `.mhero`  hero mouse parallax: sets --hx/--hy (-0.5…0.5) and --px/--py; `.mp` layers move by var(--d)
 * - ripple on pressed buttons
 * - `--sy`    scroll offset for `.px` parallax layers
 */
export function InteractionEffects() {
  useEffect(() => {
    const root = document.documentElement;

    /* ---------- scroll reveal ---------- */
    let io: IntersectionObserver | null = null;
    const reveal = (n: Element) => n.setAttribute("data-in", "");
    if (typeof IntersectionObserver === "undefined") {
      document.querySelectorAll(".rise").forEach(reveal);
    } else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              reveal(e.target);
              io?.unobserve(e.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
      );
    }
    // Track observed nodes per effect run (not with a DOM attribute) so React
    // hydration and StrictMode re-runs see untouched markup.
    const seen = new WeakSet<Element>();
    const scan = () => {
      if (!io) return;
      document.querySelectorAll(".rise:not([data-in])").forEach((n) => {
        if (seen.has(n)) return;
        seen.add(n);
        io!.observe(n);
      });
    };
    const mo = new MutationObserver(scan);
    // Start once the document has loaded (hydration done) so React never sees the
    // `data-in` attribute it did not render. Content added later is client-rendered.
    let start: ReturnType<typeof setTimeout> | undefined;
    const begin = () => {
      start = setTimeout(() => {
        scan();
        mo.observe(document.body, { childList: true, subtree: true });
      }, 120);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    /* ---------- pointer effects ---------- */
    let lastTilt: HTMLElement | null = null;
    let lastMagnet: HTMLElement | null = null;
    let lastHero: HTMLElement | null = null;
    const resetHero = () => {
      if (lastHero) {
        lastHero.style.setProperty("--hx", "0");
        lastHero.style.setProperty("--hy", "0");
      }
      lastHero = null;
    };
    const resetTilt = () => {
      if (lastTilt) {
        lastTilt.classList.remove("is-on");
        lastTilt.style.setProperty("--rx", "0deg");
        lastTilt.style.setProperty("--ry", "0deg");
      }
      lastTilt = null;
    };
    const resetMagnet = () => {
      if (lastMagnet) {
        lastMagnet.style.setProperty("--mx", "0px");
        lastMagnet.style.setProperty("--my", "0px");
      }
      lastMagnet = null;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !(e.target instanceof Element)) return;
      const t = e.target.closest<HTMLElement>(".tilt");
      if (lastTilt && lastTilt !== t) resetTilt();
      if (t) {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        t.classList.add("is-on");
        t.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
        t.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
        t.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        t.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        lastTilt = t;
      }
      const m = e.target.closest<HTMLElement>(".magnet");
      if (lastMagnet && lastMagnet !== m) resetMagnet();
      if (m) {
        const b = m.getBoundingClientRect();
        m.style.setProperty("--mx", `${((e.clientX - b.left - b.width / 2) * 0.22).toFixed(1)}px`);
        m.style.setProperty("--my", `${((e.clientY - b.top - b.height / 2) * 0.3).toFixed(1)}px`);
        lastMagnet = m;
      }
      const mh = e.target.closest<HTMLElement>(".mhero");
      if (lastHero && lastHero !== mh) resetHero();
      if (mh) {
        const hb = mh.getBoundingClientRect();
        mh.style.setProperty("--hx", ((e.clientX - hb.left) / hb.width - 0.5).toFixed(3));
        mh.style.setProperty("--hy", ((e.clientY - hb.top) / hb.height - 0.5).toFixed(3));
        mh.style.setProperty("--px", `${e.clientX - hb.left}px`);
        mh.style.setProperty("--py", `${e.clientY - hb.top}px`);
        lastHero = mh;
      }
      const sp = e.target.closest<HTMLElement>(".spot");
      if (sp) {
        const q = sp.getBoundingClientRect();
        sp.style.setProperty("--px", `${e.clientX - q.left}px`);
        sp.style.setProperty("--py", `${e.clientY - q.top}px`);
      }
    };
    const onLeave = () => {
      resetTilt();
      resetMagnet();
      resetHero();
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const b = e.target.closest<HTMLElement>("button.tap, a.tap, .btn-primary, .btn-outline, .btn-cta, .chip");
      if (!b || b.closest(".launcher") || (b as HTMLButtonElement).disabled) return;
      if (getComputedStyle(b).position === "static") b.style.position = "relative";
      b.style.overflow = "hidden";
      const r = b.getBoundingClientRect();
      const d = Math.max(r.width, r.height) * 2.2;
      const s = document.createElement("span");
      s.className = "rpl";
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      b.appendChild(s);
      setTimeout(() => s.remove(), 700);
    };

    /* ---------- parallax ---------- */
    // `data-px-anchor` layers are centred on their own position instead of a fixed offset.
    const anchor = () =>
      document.querySelectorAll<HTMLElement>("[data-px-anchor]").forEach((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        el.style.setProperty("--o", String(Math.round(top - window.innerHeight * 0.35)));
      });
    const anchorTimer = setTimeout(anchor, 200);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => root.style.setProperty("--sy", String(Math.min(window.scrollY, 6000))));
    };
    onScroll();

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", anchor);
    return () => {
      clearTimeout(anchorTimer);
      window.removeEventListener("resize", anchor);
      clearTimeout(start);
      window.removeEventListener("load", begin);
      io?.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
