import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/version/vlink";
import { notFound } from "next/navigation";
import { SimilarJobCard } from "@/components/jobs/job-card";
import { ApplyButton, AskCamieCard, JobAccordion, JobApplyProvider, ShareButton } from "@/components/jobs/job-actions";
import { Icon, type IconName } from "@/components/ui/icons";
import { JobTags } from "@/components/ui/job-tags";
import { getJob, IMG, JOB_SECTIONS, JOBS } from "@/lib/data";
import { SITE_NAME, socialMeta } from "@/lib/site";

// The whole page is built from the URL param and every param is prerendered,
// so let navigations wait for that page instead of a generic shared shell.
export const instant = false;

export function generateStaticParams() {
  return JOBS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: PageProps<"/[v]/viec-lam/[id]">): Promise<Metadata> {
  const { v, id } = await params;
  const job = getJob(id);
  if (!job) return { title: "Việc làm" };
  const description = `Ứng tuyển ${job.title} tại SHB – ${job.loc} · ${job.level} · ${job.type}. Hạn nộp hồ sơ: ${job.deadline}.`;
  return { title: job.title, description, ...socialMeta({ title: `${job.title} – ${SITE_NAME}`, description, path: `/${v}/viec-lam/${id}` }) };
}

const GALLERY = [IMG.rm, IMG.culture, IMG.training];

export default async function JobPage({ params }: PageProps<"/[v]/viec-lam/[id]">) {
  const job = getJob((await params).id);
  if (!job) notFound();

  const infos: { icon: IconName; l: string; v: string }[] = [
    { icon: "pin", l: "Địa điểm", v: job.loc },
    { icon: "brief", l: "Cấp bậc", v: job.level },
    { icon: "clock", l: "Hình thức", v: job.type },
    { icon: "calendar", l: "Kinh nghiệm", v: "1–2 năm" },
  ];
  const similar = JOBS.filter((j) => j.id !== job.id).slice(0, 3);

  return (
    <JobApplyProvider jobId={job.id}>
      {/* ---------- summary ---------- */}
      <section className="bg-surface-alt pt-28 pb-10 max-md:pt-[80px] max-md:pb-[18px]">
        <div className="wrap max-md:!w-full">
          <div className="max-md:px-4">
            <nav aria-label="Breadcrumb" className="text-sm text-muted max-md:hidden">
              <Link href="/">Trang chủ</Link> / <Link href="/viec-lam">Việc làm</Link> / <span className="text-ink">{job.title}</span>
            </nav>
            <div className="mt-5 max-md:mt-0">
              <JobTags job={job} unitClassName="!bg-white" />
            </div>
            <h1 className="rise mt-3 max-w-[820px] text-[40px] leading-[52px] font-bold text-title max-md:mt-2.5 max-md:text-[22px] max-md:leading-[1.3]">{job.title}</h1>
            <div className="mt-2 text-[15px] text-muted max-md:mt-1.5 max-md:text-xs">Đăng 2 ngày trước · Hạn nộp {job.deadline}</div>
          </div>
          <div className="mt-6 flex gap-3 max-md:mt-3 max-md:gap-2 max-md:overflow-x-auto max-md:px-4 max-md:pb-1 max-md:no-scrollbar [&>*]:shrink-0">
            {infos.map((i, n) => (
              <div key={i.l} className={`info max-md:!rounded-xl max-md:!px-3 max-md:!py-2 ${n === 3 ? "max-md:hidden" : ""}`}>
                <Icon name={i.icon} strokeWidth={1.8} />
                <div>
                  <div className="l max-md:!text-[11px]">{i.l}</div>
                  <div className="v max-md:!text-[13px]">{i.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- description + apply card ---------- */}
      <div className="wrap grid grid-cols-[1fr_360px] gap-12 pt-10 max-lg:grid-cols-[1fr_300px] max-lg:gap-8 max-md:hidden">
        <div>
          {JOB_SECTIONS.map((a, i) => (
            <div key={a.t} className="rise mb-7 border-b border-line pb-7" style={{ animationDelay: `${i * 0.08}s` }}>
              <h2 className="text-[22px] font-bold text-title">{a.t}</h2>
              <div className="mt-3 text-base leading-[1.9] whitespace-pre-line text-body">{a.body}</div>
            </div>
          ))}
          <h2 className="text-[22px] font-bold text-title">Môi trường làm việc</h2>
          <div className="mt-4 grid grid-cols-[2fr_1fr] grid-rows-[150px_150px] gap-3">
            <div className="zoom row-span-2 rounded-2xl">
              <Image src={IMG.rm} alt="" width={500} height={312} className="block size-full object-cover" />
            </div>
            <div className="zoom rounded-2xl">
              <Image src={IMG.culture} alt="" width={250} height={150} className="block size-full object-cover" />
            </div>
            <div className="zoom rounded-2xl">
              <Image src={IMG.training} alt="" width={250} height={150} className="block size-full object-cover" />
            </div>
          </div>
        </div>
        <aside className="sticky top-[104px] flex flex-col gap-4 self-start">
          <div className="card p-6">
            <div className="text-sm text-muted">Hạn nộp hồ sơ</div>
            <div className="mt-0.5 text-[22px] font-bold text-ink">{job.deadline}</div>
            <ApplyButton className="tap btn-primary mt-5 h-[52px] w-full text-base shadow-[0_14px_28px_-14px_rgba(243,112,33,.9)]">Ứng tuyển ngay</ApplyButton>
            <div className="mt-2.5 flex gap-2.5">
              <ShareButton />
            </div>
          </div>
          <AskCamieCard title={job.title} />
        </aside>
      </div>

      {/* ---------- phone: accordions, gallery, ask Camie ---------- */}
      <div className="bg-white md:hidden">
        <section className="px-4 pt-1 pb-2">
          <JobAccordion sections={JOB_SECTIONS} />
        </section>
        <section className="pt-5 pb-2">
          <h2 className="mx-4 text-base font-bold text-title">Môi trường làm việc</h2>
          <div className="track mt-3">
            {GALLERY.map((g) => (
              <Image key={g} src={g} alt="" width={280} height={170} className="block h-[170px] w-[280px] rounded-[14px] object-cover" />
            ))}
          </div>
        </section>
        <section className="p-4">
          <AskCamieCard title={job.title} compact />
        </section>
      </div>

      {/* ---------- similar jobs ---------- */}
      <section className="wrap pt-16 pb-[120px] max-md:!w-full max-md:pt-6">
        <h2 className="h2 rise !text-[28px] max-md:mx-4 max-md:!mt-0 max-md:!text-xl" style={{ animationDelay: ".08s" }}>
          Việc làm tương tự
        </h2>
        <div className="mt-6 grid grid-cols-3 gap-6 max-md:hidden">
          {similar.map((j) => (
            <SimilarJobCard key={j.id} job={j} />
          ))}
        </div>
        <div className="track mt-3 md:hidden">
          {similar.map((j) => (
            <SimilarJobCard key={j.id} job={j} />
          ))}
        </div>
      </section>

      {/* phone sticky apply bar */}
      <div className="fixed inset-x-0 bottom-0 z-10 flex gap-2.5 border-t border-line bg-white px-4 pt-3 pb-4 md:hidden">
        <ApplyButton className="tap flex h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-orange text-base font-semibold text-white shadow-[0_10px_22px_-10px_rgba(243,112,33,.8)]">
          Ứng tuyển ngay
          <Icon name="arrowRight" size={18} stroke="#fff" />
        </ApplyButton>
      </div>
    </JobApplyProvider>
  );
}
