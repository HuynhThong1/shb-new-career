"use client";

import Link from "next/link";
import { useState } from "react";
import { JobCard } from "@/components/jobs/job-card";
import { Icon } from "@/components/ui/icons";
import { MobileHeading, SectionHeading } from "@/components/ui/section-heading";
import { FEATURED_TABS, JOBS, matchesTab } from "@/lib/data";

export function FeaturedJobs() {
  const [tab, setTab] = useState(0);
  const jobs = JOBS.filter((j) => matchesTab(j, FEATURED_TABS[tab])).slice(0, 6);

  return (
    <section id="featured" className="bg-white pt-24 pb-12 max-md:bg-surface max-md:pt-8 max-md:pb-7">
      <div className="wrap max-md:!w-full">
        <div className="flex items-end justify-between max-md:px-4">
          <div className="max-md:hidden">
            <SectionHeading eyebrow="CƠ HỘI NGHỀ NGHIỆP" title="Việc làm nổi bật" sub="Các vị trí đang tuyển gấp, cập nhật mỗi ngày." />
          </div>
          <div className="rise md:hidden">
            <MobileHeading eyebrow="CƠ HỘI NGHỀ NGHIỆP" title="Việc làm nổi bật" />
          </div>
          <Link href="/viec-lam" className="tap btn-outline max-md:!hidden">
            Xem tất cả việc làm
            <Icon name="arrowRight" size={16} className="nudge" />
          </Link>
          <Link href="/viec-lam" className="tap flex items-center gap-1 text-[13px] font-semibold text-orange-ink md:hidden">
            Xem tất cả
            <Icon name="chevronRight" size={14} />
          </Link>
        </div>

        <div className="track no-scrollbar mt-8 !gap-2 max-md:mt-3.5 md:!overflow-visible md:!p-0" role="tablist" aria-label="Lọc việc làm nổi bật">
          {FEATURED_TABS.map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={i === tab} className={`chip tap ${i === tab ? "on" : ""}`} onClick={() => setTab(i)}>
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:mt-1.5 max-md:flex max-md:!gap-3 max-md:overflow-x-auto max-md:px-4 max-md:pb-2 max-md:scroll-px-4 max-md:no-scrollbar max-md:snap-x max-md:snap-mandatory">
          {jobs.map((j, i) => (
            <JobCard key={j.id} job={j} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  );
}
