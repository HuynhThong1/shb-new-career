import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/version/vlink";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/news/article-card";
import { NewsAllButton } from "@/components/news/news-all-button";
import { ShareButtons } from "@/components/news/share-buttons";
import { Icon } from "@/components/ui/icons";
import { ARTICLES, articleExcerpt, articleParas, readTime } from "@/lib/data";
import { SITE_NAME, socialMeta } from "@/lib/site";

// The whole page is built from the URL param and every param is prerendered,
// so let navigations wait for that page instead of a generic shared shell.
export const instant = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[v]/tin-tuc/[slug]">): Promise<Metadata> {
  const { v, slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  const description = articleExcerpt(a);
  return { title: a.t, description, ...socialMeta({ title: `${a.t} – ${SITE_NAME}`, description, path: `/${v}/tin-tuc/${slug}`, image: a.img, type: "article" }) };
}

export default async function ArticlePage({ params }: PageProps<"/[v]/tin-tuc/[slug]">) {
  const { slug } = await params;
  const idx = ARTICLES.findIndex((a) => a.slug === slug);
  if (idx < 0) notFound();
  const a = ARTICLES[idx];
  const before = ARTICLES[(idx + ARTICLES.length - 1) % ARTICLES.length];
  const after = ARTICLES[(idx + 1) % ARTICLES.length];
  // Same-topic stories first.
  const related = ARTICLES.filter((x) => x.slug !== slug)
    .sort((x, y) => Number(y.k === a.k) - Number(x.k === a.k))
    .slice(0, 3);

  return (
    <>
      <article className="bg-white">
        <section className="pt-28 max-md:pt-16">
          <div className="wrap art-wrap max-md:hidden">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <Link href="/">Trang chủ</Link> / <Link href="/#news">Tin tức</Link> / <span className="text-ink">{a.k}</span>
            </nav>
          </div>
          <Image className="block h-[230px] w-full object-cover md:hidden" src={a.img} alt="" width={390} height={230} priority />
          <div className="wrap art-wrap max-md:pt-[18px]">
            <div className="news-meta rise mt-6 max-md:!mt-0 max-md:!gap-2 max-md:!text-xs">
              <span className="tag-unit max-md:!px-2 max-md:!text-[11px] max-md:!font-bold">{a.k}</span>
              <span>
                {a.d} · {readTime(a)}
              </span>
            </div>
            <h1 className="rise art-h1" style={{ animationDelay: ".05s" }}>
              {a.t}
            </h1>
            <p className="rise art-lead" style={{ animationDelay: ".1s" }}>
              {articleExcerpt(a)}
            </p>
          </div>
          <div className="wrap rise mt-8 max-md:hidden" style={{ animationDelay: ".15s" }}>
            <Image className="art-hero" src={a.img} alt="" width={1200} height={480} priority />
          </div>
        </section>

        <section className="pt-12 pb-[72px] max-md:pt-4 max-md:pb-2">
          <div className="wrap art-layout">
            <ShareButtons />
            <div className="art-body max-md:order-first">
              {articleParas(a).map((p) => (
                <p key={p} className={p.startsWith("[") ? "art-note" : undefined}>
                  {p}
                </p>
              ))}
              {/* Trang đọc trong portal chỉ có tóm tắt; bài đầy đủ nằm trên shb.com.vn */}
              <div className="art-src">
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="tap btn-outline">
                  Đọc bài gốc trên SHB.com.vn
                  <Icon name="arrowUpRight" size={16} />
                </a>
              </div>
              <div className="art-nav max-md:!mt-4 max-md:!border-0 max-md:!pt-0">
                <Link href={`/tin-tuc/${before.slug}`} className="tap">
                  <small>← Bài trước</small>
                  <b>{before.t}</b>
                </Link>
                <Link href={`/tin-tuc/${after.slug}`} className="tap nx">
                  <small>Bài tiếp theo →</small>
                  <b>{after.t}</b>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>

      <section className="bg-surface py-[72px] max-md:pt-5 max-md:pb-0">
        <div className="wrap max-md:!w-full">
          <div className="flex items-end justify-between gap-6 max-md:px-4">
            <h2 className="h2 rise !m-0 max-md:!text-[19px] max-md:!leading-tight">Bài viết liên quan</h2>
            <div className="max-md:hidden">
              <NewsAllButton />
            </div>
          </div>
          <div className="news-grid mt-8 max-md:hidden">
            {related.map((r, i) => (
              <ArticleCard key={r.slug} a={r} delay={i * 0.08} />
            ))}
          </div>
          <div className="track mt-3 md:hidden">
            {related.map((r, i) => (
              <ArticleCard key={r.slug} a={r} delay={i * 0.08} phoneWidth={260} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
