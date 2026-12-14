"use client";

import Link from "next/link";
import { useState } from "react";
import { ARTICLES, NEWS_CATEGORIES } from "@/lib/data";
import { ArticleCard, FeaturedArticle } from "./article-card";

const count = (cat: string) => (cat === "Tất cả" ? ARTICLES.length : ARTICLES.filter((a) => a.k === cat).length);

export function NewsList() {
  const [cat, setCat] = useState(0);
  const list = ARTICLES.filter((a) => cat === 0 || a.k === NEWS_CATEGORIES[cat]);
  const [lead, ...rest] = list;

  return (
    <>
      <section className="bg-[linear-gradient(160deg,#1E1D5C,#2F2E79_60%,#423F96)] pt-28 pb-10 text-white max-md:hidden">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-sm text-lavender">
            <Link href="/">Trang chủ</Link> / <span className="text-white">Tin tức</span>
          </nav>
          <h1 className="rise mt-4 text-[40px] leading-[1.2] font-extrabold">Tin tức &amp; hoạt động</h1>
          <p className="rise mt-2.5 text-base text-lavender" style={{ animationDelay: ".06s" }}>
            Câu chuyện, giải thưởng và hoạt động của người SHB.
          </p>
          <div className="news-tabs" role="tablist" aria-label="Chủ đề tin tức">
            {NEWS_CATEGORIES.map((c, i) => (
              <button key={c} type="button" role="tab" aria-selected={i === cat} className={`tap news-tab ${i === cat ? "on" : ""}`} onClick={() => setCat(i)}>
                {c}
                <span className="news-count">{count(c)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mn-tabs md:hidden" role="tablist" aria-label="Chủ đề tin tức">
        {NEWS_CATEGORIES.map((c, i) => (
          <button key={c} type="button" role="tab" aria-selected={i === cat} className={`tap mn-tab ${i === cat ? "on" : ""}`} onClick={() => setCat(i)}>
            {c}
            <small>{count(c)}</small>
          </button>
        ))}
      </div>

      <section className="bg-surface pt-10 pb-16 max-md:pt-0 max-md:pb-5">
        <div className="wrap flex flex-col max-md:gap-3.5">
          {lead && <FeaturedArticle a={lead} />}
          <div className="news-grid max-md:!flex max-md:!flex-col max-md:!gap-3.5">
            {rest.map((a, i) => (
              <ArticleCard key={a.slug} a={a} delay={i * 0.08} />
            ))}
          </div>
          {!lead && <div className="card border-dashed p-10 text-center text-muted">Chưa có bài viết trong chủ đề này.</div>}
        </div>
      </section>
    </>
  );
}
