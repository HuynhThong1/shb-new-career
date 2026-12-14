import type { Metadata } from "next";
import { Suspense } from "react";
import { JobsBrowser, JobsBrowserFromParams } from "@/components/jobs/jobs-browser";
import { NewsletterBanner } from "@/components/newsletter";

export const metadata: Metadata = { title: "Việc làm tại SHB" };

export default function JobsPage() {
  return (
    <>
      {/* The URL (?q=…&f=…) is read on the client; the fallback is the same page with no filters, still loading. */}
      <Suspense fallback={<JobsBrowser />}>
        <JobsBrowserFromParams />
      </Suspense>
      <NewsletterBanner />
    </>
  );
}
