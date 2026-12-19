import Image from "next/image";
import Link from "@/components/version/vlink";
import { Icon } from "@/components/ui/icons";
import { articleExcerpt, readTime, type Article } from "@/lib/data";

/** Grid card (desktop) / stacked card (phone) for news lists. */
export function ArticleCard({ a, delay = 0, phoneWidth }: { a: Article; delay?: number; phoneWidth?: number }) {
  const href = `/tin-tuc/${a.slug}`;
  return (
    <>
      <Link href={href} className="card tilt rise flex flex-col overflow-hidden max-md:hidden" style={{ animationDelay: `${delay}s` }}>
        <div className="zoom flex-none">
          <Image src={a.img} alt="" width={384} height={220} className="block h-[220px] w-full object-cover" />
        </div>
        <div className="p-5">
          <div className="news-meta">
            <span className="tag-unit">{a.k}</span>
            <span>{a.d}</span>
          </div>
          <div className="mt-3 text-lg leading-[26px] font-bold">{a.t}</div>
          <span className="mt-4 flex items-center gap-1.5 text-sm font-bold text-orange-ink">
            Đọc tiếp
            <Icon name="arrowRight" size={14} className="nudge" />
          </span>
        </div>
      </Link>
      <Link href={href} className="mn-card lift rise md:hidden" style={{ animationDelay: `${delay}s`, width: phoneWidth }}>
        <Image src={a.img} alt="" width={358} height={170} className="block h-[170px] w-full object-cover" />
        <div className="px-3.5 pt-3 pb-3.5">
          <div className="mn-meta">
            <span className="mn-k">{a.k}</span>
            <span>{a.d}</span>
          </div>
          <div className="mt-2 text-[15.5px] leading-[1.4] font-bold">{a.t}</div>
          <div className="mt-2.5 flex items-center gap-1 text-[13px] font-bold text-orange-ink">
            Đọc tiếp
            <Icon name="arrowRight" size={14} />
          </div>
        </div>
      </Link>
    </>
  );
}

/** Large lead story at the top of the news list. */
export function FeaturedArticle({ a }: { a: Article }) {
  const href = `/tin-tuc/${a.slug}`;
  return (
    <>
      <Link href={href} className="card tilt rise news-feat max-md:!hidden">
        <div className="zoom">
          <Image src={a.img} alt="" width={680} height={400} />
        </div>
        <div className="news-feat-body">
          <div className="news-meta">
            <span className="tag-unit">{a.k}</span>
            <span>
              {a.d} · {readTime(a)}
            </span>
          </div>
          <h2>{a.t}</h2>
          <p>{articleExcerpt(a)}</p>
          <span className="news-read">
            Đọc bài viết
            <Icon name="arrowRight" size={16} className="nudge" />
          </span>
        </div>
      </Link>
      <Link href={href} className="mn-card lift rise md:hidden">
        <Image src={a.img} alt="" width={358} height={210} className="block h-[210px] w-full object-cover" />
        <div className="px-4 pt-3.5 pb-4">
          <div className="mn-meta">
            <span className="mn-k">{a.k}</span>
            <span>
              {a.d} · {readTime(a)}
            </span>
          </div>
          <div className="mt-2.5 text-[19px] leading-[1.35] font-extrabold text-ink">{a.t}</div>
          <div className="mt-1.5 text-[13.5px] leading-[1.6] text-muted">{articleExcerpt(a)}</div>
          <div className="mt-3 flex items-center gap-1.5 text-sm font-bold text-orange-ink">
            Đọc bài viết
            <Icon name="arrowRight" size={16} />
          </div>
        </div>
      </Link>
    </>
  );
}
