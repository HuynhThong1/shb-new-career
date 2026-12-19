import type { Metadata } from "next";
import Link from "@/components/version/vlink";
import { notFound } from "next/navigation";
import { SuccessMark } from "@/components/ui/icons";
import { getJob, JOBS } from "@/lib/data";

export const metadata: Metadata = { title: "Ứng tuyển thành công" };

// The whole page is built from the URL param and every param is prerendered,
// so let navigations wait for that page instead of a generic shared shell.
export const instant = false;

export function generateStaticParams() {
  return JOBS.map((j) => ({ id: j.id }));
}

const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  left: `${2 + i * 3.5}%`,
  color: ["#F37021", "var(--color-navy)", "#1FA45B", "#FFBFA0"][i % 4],
  delay: `${0.3 + (i % 6) * 0.12}s`,
}));

export default async function ApplySuccessPage({ params }: PageProps<"/[v]/viec-lam/[id]/ung-tuyen-thanh-cong">) {
  const job = getJob((await params).id);
  if (!job) notFound();

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-surface pt-20 max-md:bg-white max-md:p-8">
      {CONFETTI.map((c, i) => (
        <i key={i} className="confetti" style={{ left: c.left, background: c.color, animationDelay: c.delay }} />
      ))}
      <div className="card relative w-[560px] max-w-full p-12 text-center max-md:border-0 max-md:p-0">
        <SuccessMark size={112} animated />
        <h1 className="rise mt-6 text-[32px] font-bold text-title max-md:mt-5 max-md:text-[22px]" style={{ animationDelay: ".5s" }}>
          Ứng tuyển thành công!
        </h1>
        <p className="rise mt-2.5 text-base leading-[1.7] text-muted max-md:mt-2 max-md:text-[15px] max-md:leading-[1.6]" style={{ animationDelay: ".6s" }}>
          SHB đã nhận hồ sơ cho vị trí <b className="text-ink">{job.title}</b>. Chúng tôi sẽ liên hệ trong 5 ngày làm việc
          <span className="max-md:hidden"> qua email và số điện thoại bạn đã cung cấp</span>.
        </p>
        <div
          className="rise mt-5 flex items-center justify-between rounded-[14px] border border-dashed border-[#D5D6DF] bg-[#F6F7FA] px-[18px] py-3.5 text-left max-md:mt-[18px] max-md:block max-md:px-3.5 max-md:py-3"
          style={{ animationDelay: ".65s" }}
        >
          <div>
            <div className="text-[13px] text-muted max-md:text-xs">Mã hồ sơ</div>
            <div className="text-lg font-bold tracking-[.5px] text-ink max-md:text-[17px]">SHB-261210-0481</div>
          </div>
          <div className="max-w-[240px] text-right text-[13px] text-muted max-md:mt-0.5 max-md:max-w-none max-md:text-left max-md:text-xs">
            <span className="max-md:hidden">Đã gửi email xác nhận. Dùng mã này khi liên hệ tuyển dụng.</span>
            <span className="md:hidden">Đã gửi email xác nhận – không cần tài khoản để theo dõi.</span>
          </div>
        </div>
        <div className="rise mt-8 flex justify-center gap-3 max-md:mt-7 max-md:flex-col-reverse max-md:gap-2.5" style={{ animationDelay: ".7s" }}>
          <Link href="/" className="tap btn-outline h-[52px] justify-center px-7 text-base max-md:h-12">
            Về trang chủ
          </Link>
          <Link href="/viec-lam" className="tap btn-primary h-[52px] px-7 text-base max-md:h-12">
            Xem việc làm khác
          </Link>
        </div>
      </div>
    </div>
  );
}
