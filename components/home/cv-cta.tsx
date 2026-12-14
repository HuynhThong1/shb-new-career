"use client";

import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";

/** "Gửi CV – nhận gợi ý": opens Camie on the CV-upload step. */
export function CvCta() {
  const { ask } = useApp();
  return (
    <button
      type="button"
      className="tap btn-navy magnet relative flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-6 text-base font-semibold text-white shadow-[0_14px_28px_-14px_rgba(27,26,74,.8)] max-md:mt-5 max-md:w-full"
      onClick={() => ask("Mình muốn gửi CV để nhận gợi ý", "cv")}
    >
      <Icon name="upload" size={20} stroke="#F58220" strokeWidth={1.9} />
      Gửi CV – nhận gợi ý
    </button>
  );
}
