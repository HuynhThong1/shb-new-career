import type { Metadata } from "next";
import Link from "next/link";
import { TalentPoolForm } from "@/components/talent-pool-form";

export const metadata: Metadata = { title: "Gửi hồ sơ vào kho ứng viên" };

export default function TalentPoolPage() {
  return (
    <>
      <section className="bg-[linear-gradient(160deg,#1E1D5C,#2F2E79_60%,#423F96)] pt-28 pb-[120px] text-white max-md:bg-navy max-md:px-4 max-md:pt-[18px] max-md:pb-14">
        <div className="wrap max-w-[860px] max-md:!w-full">
          <nav aria-label="Breadcrumb" className="text-sm text-lavender max-md:hidden">
            <Link href="/">Trang chủ</Link> / <span className="text-white">Kho ứng viên</span>
          </nav>
          <h1 className="rise mt-4 text-[40px] leading-[1.2] font-extrabold max-md:hidden">Gửi hồ sơ vào kho ứng viên SHB</h1>
          <p className="rise mt-2.5 text-base leading-[1.6] text-lavender max-md:mt-0 max-md:text-sm max-md:text-lavender-light" style={{ animationDelay: ".06s" }}>
            Chưa tìm thấy vị trí phù hợp? Để lại thông tin, SHB sẽ liên hệ khi có cơ hội dành cho bạn.
          </p>
        </div>
      </section>
      <section className="bg-surface pb-24 max-md:pb-[104px]">
        <div className="wrap relative -mt-20 max-w-[860px] max-md:-mt-10">
          <TalentPoolForm />
        </div>
      </section>
    </>
  );
}
