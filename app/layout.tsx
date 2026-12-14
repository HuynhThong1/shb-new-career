import type { Metadata, Viewport } from "next";
import { CamieWidget } from "@/components/camie/camie-widget";
import { Header } from "@/components/layout/header";
import { AppProvider } from "@/components/providers/app-provider";
import { InteractionEffects } from "@/components/providers/interaction-effects";
// Nunito is self-hosted (Latin + Vietnamese subsets) so pages render the same offline and behind firewalls.
import "@fontsource-variable/nunito/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SHB Tuyển dụng – Nơi khởi nguồn khát vọng dẫn đầu", template: "%s · SHB Tuyển dụng" },
  description: "Cơ hội nghề nghiệp tại Ngân hàng TMCP Sài Gòn – Hà Nội (SHB): việc làm mới, quy trình tuyển dụng minh bạch và môi trường phát triển bền vững.",
};

export const viewport: Viewport = {
  themeColor: "#2F2E79",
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
