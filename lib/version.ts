/**
 * Hai version giao diện chạy song song trên cùng một app để so sánh:
 * - /v1: bản gốc (màu chủ đạo chàm).
 * - /v2: Version 2 – màu chủ đạo cam + nút theo app SAHA.
 * Version là segment đầu của URL (app/[v]); màu khác nhau nằm trong globals.css theo <html data-v>.
 */
export const VERSIONS = ["v1", "v2"] as const;
export type Version = (typeof VERSIONS)[number];
/** Version mở khi vào "/" hoặc link cũ không có /v1, /v2. */
export const DEFAULT_VERSION: Version = "v1";

export const VERSION_LABEL: Record<Version, string> = {
  v1: "V1 · Chàm",
  v2: "V2 · Cam (SAHA)",
};

export function isVersion(v: unknown): v is Version {
  return VERSIONS.includes(v as Version);
}

/** "/viec-lam?q=x" → "/v2/viec-lam?q=x". Link ngoài, "#..." và link đã có version giữ nguyên. */
export function withVersion(v: Version, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (VERSIONS.some((x) => href === `/${x}` || href.startsWith(`/${x}/`) || href.startsWith(`/${x}?`) || href.startsWith(`/${x}#`))) return href;
  if (href === "/") return `/${v}`;
  if (href.startsWith("/?") || href.startsWith("/#")) return `/${v}${href.slice(1)}`;
  return `/${v}${href}`;
}

/** "/v2/viec-lam" → "/viec-lam", "/v2" → "/". */
export function stripVersion(path: string): string {
  const m = /^\/(v1|v2)(?=\/|$)/.exec(path);
  if (!m) return path;
  return path.slice(m[0].length) || "/";
}
