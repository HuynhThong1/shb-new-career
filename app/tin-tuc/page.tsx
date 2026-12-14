import type { Metadata } from "next";
import { NewsletterBanner } from "@/components/newsletter";
import { NewsList } from "@/components/news/news-list";

export const metadata: Metadata = { title: "Tin tức & hoạt động" };

export default function NewsPage() {
  return (
    <>
      <NewsList />
      <div className="bg-surface">
        <NewsletterBanner />
      </div>
    </>
  );
}
