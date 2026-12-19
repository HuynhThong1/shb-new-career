import type { Metadata } from "next";
import Link from "@/components/version/vlink";
import { TalentPoolForm } from "@/components/talent-pool-form";

export const metadata: Metadata = { title: "Ứng tuyển tại SHB" };

/** Menu "Ứng tuyển": gửi hồ sơ vào kho ứng viên (Talent pool). */
export default function TalentPoolPage() {
  return (
    <>
      <section className="hero-warm pg-hero pg-pf relative pt-28 pb-[120px] text-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <i className="vc vc2" />
          <i className="vc vc3" />
          <i className="vc-sq" />
        </div>
        <div className="wrap relative max-w-[860px]">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/">Trang chủ</Link> / <span className="font-semibold text-title">Ứng tuyển</span>
          </nav>
          <h1 className="rise mt-4 text-[40px] leading-[1.2] font-extrabold">Ứng tuyển tại SHB</h1>
          <p className="rise mt-2.5 text-base leading-[1.6] text-muted" style={{ animationDelay: ".06s" }}>
            Gửi hồ sơ một lần, SHB sẽ liên hệ khi có vị trí phù hợp với kinh nghiệm và mong muốn của bạn.
          </p>
        </div>
      </section>
      <section className="bg-surface pb-24">
        <div className="wrap relative -mt-20 max-w-[860px]">
          <TalentPoolForm />
        </div>
      </section>
    </>
  );
}
