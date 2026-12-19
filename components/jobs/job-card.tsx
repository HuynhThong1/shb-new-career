import Image from "next/image";
import Link from "@/components/version/vlink";
import { FlameIcon, Icon } from "@/components/ui/icons";
import { JobTags } from "@/components/ui/job-tags";
import type { Job } from "@/lib/data";

function Meta({ icon, children }: { icon: "pin" | "brief" | "clock"; children: React.ReactNode }) {
  return (
    <div className="meta">
      <Icon name={icon} />
      {children}
    </div>
  );
}

/** Featured job card – grid card on desktop, 272 px swipe card on phones. */
export function JobCard({ job, delay = 0 }: { job: Job; delay?: number }) {
  const href = `/viec-lam/${job.id}`;
  return (
    <>
      <div className="card tilt rise flex flex-col p-4 max-md:hidden" style={{ animationDelay: `${delay}s` }}>
        <Link href={href} className="block text-left" tabIndex={-1} aria-hidden="true">
          <div className="zoom rounded-xl">
            <Image src={job.img} alt="" width={360} height={200} className="block h-[200px] w-full object-cover" />
          </div>
        </Link>
        <div className="mt-4">
          <JobTags job={job} />
        </div>
        <Link href={href} className="mt-2 h-[52px] overflow-hidden text-left text-lg leading-[26px] font-semibold text-ink">
          {job.title}
        </Link>
        <Meta icon="pin">{job.loc}</Meta>
        <Meta icon="brief">Chuyên viên</Meta>
        <Meta icon="clock">Hạn nộp: {job.deadline}</Meta>
        <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-4">
          <span className="text-[13px] text-subtle">Đăng 2 ngày trước</span>
          <Link href={href} className="tap btn-outline sm">
            Ứng tuyển
          </Link>
        </div>
      </div>

      <div className="lift rise w-[272px] shrink-0 snap-start rounded-2xl border border-line bg-white p-3 md:hidden" style={{ animationDelay: `${delay}s` }}>
        <Link href={href} className="block w-full text-left">
          <Image src={job.img} alt="" width={248} height={128} className="block h-32 w-full rounded-xl object-cover" />
          <div className="mt-2.5">
            <JobTags job={job} compact />
          </div>
          <div className="mt-2 h-10 overflow-hidden text-[15px] leading-[1.35] font-semibold">{job.title}</div>
          <div className="mt-1.5 text-xs text-muted">
            {job.loc} · Hạn {job.deadline}
          </div>
        </Link>
        <Link href={href} className="tap mt-3 flex justify-center rounded-full border-[1.5px] border-navy px-4 py-[7px] text-[13px] font-semibold text-title">
          Ứng tuyển
        </Link>
      </div>
    </>
  );
}

/** Row used in the jobs list. */
export function JobRow({ job, delay = 0 }: { job: Job; delay?: number }) {
  const href = `/viec-lam/${job.id}`;
  return (
    <>
      <div className="card lift rise flex items-center gap-5 p-5 max-md:hidden" style={{ animationDelay: `${delay}s` }}>
        <Link href={href} className="flex min-w-0 flex-1 items-center gap-5 text-left">
          <Image src={job.img} alt="" width={96} height={96} className="size-24 shrink-0 rounded-xl object-cover" />
          <div className="min-w-0">
            <JobTags job={job} />
            <div className="mt-2 text-lg font-semibold text-ink">{job.title}</div>
            <div className="mt-1.5 flex gap-5">
              <span className="meta !m-0">
                <Icon name="pin" />
                {job.loc}
              </span>
              <span className="meta !m-0">
                <Icon name="clock" />
                Hạn nộp: {job.deadline}
              </span>
            </div>
          </div>
        </Link>
        <Link href={href} className="tap btn-primary h-11 px-[22px] text-[15px]">
          Ứng tuyển
        </Link>
      </div>

      <Link href={href} className="lift rise flex items-center gap-3 rounded-[14px] border border-line bg-white p-2.5 text-left md:hidden" style={{ animationDelay: `${delay}s` }}>
        <Image src={job.img} alt="" width={56} height={56} className="size-14 shrink-0 rounded-[10px] object-cover" />
        <div className="min-w-0 flex-1">
          <span className="rounded-full bg-orange-soft px-2 py-0.5 text-[11px] font-semibold text-orange-ink">{job.unit}</span>
          <div className="mt-1 truncate text-sm font-semibold">{job.title}</div>
          <div className="mt-0.5 text-xs text-muted">
            {job.loc} · Hạn {job.deadline}
          </div>
        </div>
      </Link>
    </>
  );
}

/** Smaller card for "Việc làm tương tự". */
export function SimilarJobCard({ job }: { job: Job }) {
  const href = `/viec-lam/${job.id}`;
  return (
    <>
      <Link href={href} className="card tilt rise flex flex-col items-start p-4 text-left max-md:hidden">
        <div className="zoom flex-none self-stretch rounded-xl">
          <Image src={job.img} alt="" width={360} height={160} className="block h-40 w-full object-cover" />
        </div>
        <div className="mt-3.5">
          <JobTags job={job} showNew={false} />
        </div>
        <div className="mt-2 text-[17px] font-semibold">{job.title}</div>
        <Meta icon="pin">{job.loc}</Meta>
      </Link>
      <Link href={href} className="lift rise flex w-60 shrink-0 snap-start flex-col items-stretch rounded-2xl border border-line bg-white p-3 text-left md:hidden">
        <Image src={job.img} alt="" width={216} height={110} className="block h-[110px] w-full rounded-xl object-cover" />
        {job.hot && (
          <span className="mtag-hot mt-2 self-start">
            <FlameIcon size={10} />
            Hot job
          </span>
        )}
        <div className="mt-2 text-sm font-semibold">{job.title}</div>
        <div className="mt-0.5 text-xs text-muted">{job.loc}</div>
      </Link>
    </>
  );
}
