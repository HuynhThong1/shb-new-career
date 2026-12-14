import type { Metadata } from "next";

export const SITE_NAME = "SHB Tuyển dụng";

/**
 * Public origin of the site. Open Graph / Twitter images and canonical URLs must be absolute,
 * so set SITE_URL (at build time) to the host the site is served from, e.g. the STG or production host.
 */
export const SITE_URL = process.env.SITE_URL || "https://shbjobs.shb.com.vn";

/** Default share image (1200×630) shown when a link is pasted into Zalo, Facebook, Messenger, LinkedIn, X… */
const SHARE_IMAGE = { url: "/images/og-share.jpg", width: 1200, height: 630, alt: "SHB Tuyển dụng – Nơi khởi nguồn khát vọng dẫn đầu" };

/**
 * Open Graph + Twitter card fields for a page. Pages that set their own `openGraph` do not inherit the layout's,
 * so every page builds its card through here. `image` overrides the default share image; without `path` no og:url
 * is emitted (the layout does this so child pages without their own card do not claim the home page as canonical).
 */
export function socialMeta({ title, description, path, image, type = "website" }: { title: string; description: string; path?: string; image?: string; type?: "website" | "article" }): Pick<Metadata, "openGraph" | "twitter"> {
  const img = image ? { url: image, alt: title } : SHARE_IMAGE;
  return {
    openGraph: { type, locale: "vi_VN", siteName: SITE_NAME, title, description, ...(path && { url: path }), images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}
