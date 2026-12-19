import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { v as rootV } from "next/root-params";
import { CamieWidget } from "@/components/camie/camie-widget";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AppProvider } from "@/components/providers/app-provider";
import { InteractionEffects } from "@/components/providers/interaction-effects";
import { VersionSwitch } from "@/components/version/version-switch";
import { SITE_NAME, SITE_URL, socialMeta } from "@/lib/site";
import { isVersion, VERSIONS } from "@/lib/version";
// Inter (body) is self-hosted with Vietnamese subsets; SHB Sans (titles) is declared in globals.css from /public/fonts.
import "@fontsource-variable/inter/wght.css";
import "../globals.css";

const TITLE = "SHB Tuyển dụng – Nơi khởi nguồn khát vọng dẫn đầu";
const DESCRIPTION = "Cơ hội nghề nghiệp tại Ngân hàng TMCP Sài Gòn – Hà Nội (SHB): việc làm mới, quy trình tuyển dụng minh bạch và môi trường phát triển bền vững.";

// Icons live in public/images (favicon.ico is also served at /favicon.ico via a rewrite in next.config.ts). The share image is set in lib/site.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: "/images/favicon.ico", sizes: "any" },
      { url: "/images/icon.png", type: "image/png", sizes: "96x96" },
    ],
    apple: { url: "/images/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  ...socialMeta({ title: TITLE, description: DESCRIPTION }),
};

export const viewport: Viewport = {
  themeColor: "#F37021",
};

export function generateStaticParams() {
  return VERSIONS.map((v) => ({ v }));
}

/** Root layout theo version (/v1, /v2): data-v trên <html> chọn bộ màu trong globals.css. */
export default async function RootLayout({ children }: LayoutProps<"/[v]">) {
  const v = await rootV();
  // Chỉ có /v1 và /v2; version khác → 404.
  if (!isVersion(v)) notFound();
  return (
    <html lang="vi" data-v={v}>
      <body>
        {/* Without JS the scroll-reveal never fires, so show everything. */}
        <noscript>
          <style>{`.rise{opacity:1!important}`}</style>
        </noscript>
        <AppProvider>
          <Header />
          {children}
          {/* Footer dùng chung cho mọi route. */}
          <Footer />
          <CamieWidget />
          <VersionSwitch />
          <InteractionEffects />
        </AppProvider>
      </body>
    </html>
  );
}
