import type { Metadata, Viewport } from "next";
import { CamieWidget } from "@/components/camie/camie-widget";
import { Header } from "@/components/layout/header";
import { AppProvider } from "@/components/providers/app-provider";
import { InteractionEffects } from "@/components/providers/interaction-effects";
// Inter (body) is self-hosted with Vietnamese subsets; SHB Sans (titles) is declared in globals.css from /public/fonts.
import "@fontsource-variable/inter/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SHB Tuyển dụng – Nơi khởi nguồn khát vọng dẫn đầu", template: "%s · SHB Tuyển dụng" },
  description: "Cơ hội nghề nghiệp tại Ngân hàng TMCP Sài Gòn – Hà Nội (SHB): việc làm mới, quy trình tuyển dụng minh bạch và môi trường phát triển bền vững.",
};

export const viewport: Viewport = {
  themeColor: "#F37021",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body>
        {/* Without JS the scroll-reveal never fires, so show everything. */}
        <noscript>
          <style>{`.rise{opacity:1!important}`}</style>
        </noscript>
        <AppProvider>
          <Header />
          {children}
          <CamieWidget />
          <InteractionEffects />
        </AppProvider>
      </body>
    </html>
  );
}
