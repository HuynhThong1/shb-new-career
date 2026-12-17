"use client";

import { useApp } from "@/components/providers/app-provider";
import { Icon } from "@/components/ui/icons";
import { NEWS_ALL_URL } from "@/lib/data";

/** "Xem tất cả tin tức" → trang tin tức trên shb.com.vn. TODO(SHB): URL chưa có, tạm hiện toast. */
export function NewsAllButton() {
  const { toast } = useApp();
  const go = () => (NEWS_ALL_URL ? window.open(NEWS_ALL_URL, "_blank", "noopener") : toast("Xem tất cả tin tức – chờ SHB gửi link"));
  return (
    <button type="button" className="tap btn-outline" onClick={go}>
      Xem tất cả tin tức
      <Icon name="arrowRight" size={16} className="nudge" />
    </button>
  );
}
