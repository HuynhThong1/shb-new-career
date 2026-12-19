"use client";

import NextLink from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { type ComponentProps, useMemo } from "react";
import { DEFAULT_VERSION, isVersion, stripVersion, type Version, withVersion } from "@/lib/version";

/** Version của trang hiện tại (segment [v] của URL). */
export function useVersion(): Version {
  const { v } = useParams<{ v?: string }>();
  return isVersion(v) ? v : DEFAULT_VERSION;
}

/** Đường dẫn hiện tại không kèm /v1, /v2 – để so khớp menu, trang thành công… */
export function usePagePath(): string {
  return stripVersion(usePathname());
}

/** Như useRouter() nhưng push/replace tự giữ version hiện tại. */
export function useVersionRouter() {
  const router = useRouter();
  const v = useVersion();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, opts?: Parameters<typeof router.push>[1]) => router.push(withVersion(v, href), opts),
      replace: (href: string, opts?: Parameters<typeof router.replace>[1]) => router.replace(withVersion(v, href), opts),
    }),
    [router, v],
  );
}

/** next/link giữ version hiện tại: href "/viec-lam" ở trang /v2 → "/v2/viec-lam". */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const v = useVersion();
  return <NextLink href={typeof href === "string" ? withVersion(v, href) : href} {...rest} />;
}
