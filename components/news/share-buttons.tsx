"use client";

import { useApp } from "@/components/providers/app-provider";
import { FacebookIcon, Icon, LinkedInIcon } from "@/components/ui/icons";

/** Sticky share rail (desktop) / inline share row (phone). */
export function ShareButtons() {
  const { toast } = useApp();
  const copy = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    toast("Đã sao chép liên kết bài viết");
  };
  return (
    <>
      <aside className="art-share max-md:!hidden" aria-label="Chia sẻ bài viết">
        CHIA SẺ
        <button type="button" className="tap" aria-label="Chia sẻ lên Facebook" onClick={() => toast("Chia sẻ lên Facebook – bản mẫu")}>
          <FacebookIcon />
        </button>
        <button type="button" className="tap" aria-label="Chia sẻ lên LinkedIn" onClick={() => toast("Chia sẻ lên LinkedIn – bản mẫu")}>
          <LinkedInIcon />
        </button>
        <button type="button" className="tap" aria-label="Sao chép liên kết" onClick={copy}>
          <Icon name="link" size={18} />
        </button>
      </aside>
      <div className="flex items-center gap-2 border-y border-[#EEF0F5] py-3.5 md:hidden">
        <span className="flex-1 text-xs font-bold text-subtle">CHIA SẺ BÀI VIẾT</span>
        <button
          type="button"
          className="tap flex size-10 items-center justify-center rounded-full border border-line text-title"
          aria-label="Chia sẻ lên Facebook"
          onClick={() => toast("Chia sẻ lên Facebook – bản mẫu")}
        >
          <FacebookIcon />
        </button>
        <button type="button" className="tap flex size-10 items-center justify-center rounded-full border border-line text-title" aria-label="Sao chép liên kết" onClick={copy}>
          <Icon name="link" size={18} />
        </button>
      </div>
    </>
  );
}
