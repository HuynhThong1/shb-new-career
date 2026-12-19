"use client";

import { useRouter } from "next/navigation";
import { VERSION_LABEL, VERSIONS } from "@/lib/version";
import { usePagePath, useVersion } from "./vlink";

/**
 * Nút nổi ở mép trái màn hình để chuyển qua lại V1 / V2 ở cùng trang
 * (giữ đường dẫn, query, #hash và vị trí cuộn) – dùng để so sánh hai version.
 */
export function VersionSwitch() {
  const router = useRouter();
  const current = useVersion();
  const path = usePagePath();

  const go = (v: string) => {
    if (v === current) return;
    const { search, hash } = window.location;
    router.push(`/${v}${path === "/" ? "" : path}${search}${hash}`, { scroll: false });
  };

  return (
    <div className="vswitch" role="group" aria-label="Chọn version giao diện">
      {VERSIONS.map((v) => (
        <button key={v} type="button" className={`tap ${v === current ? "on" : ""}`} aria-pressed={v === current} title={VERSION_LABEL[v]} onClick={() => go(v)}>
          {v.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
