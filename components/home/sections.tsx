import Image from "next/image";
import Link from "@/components/version/vlink";
import { CvCta } from "@/components/home/cv-cta";
import { NewsAllButton } from "@/components/news/news-all-button";
import { GoArrows, Icon } from "@/components/ui/icons";
import { Odometer } from "@/components/ui/odometer";
import { MobileHeading, SectionHeading } from "@/components/ui/section-heading";
import { ARTICLES, BENEFITS, IMG, REGIONS, STATS } from "@/lib/data";

/* ---------------- Regions ---------------- */

export function Regions() {
  return (
    <section id="regions" className="bg-white pt-12 pb-24 max-md:bg-transparent max-md:pt-1 max-md:pb-7">
      <div className="wrap max-md:hidden">
        <SectionHeading title="Làm việc gần nơi bạn sống" />
        <div className="reg-grid mt-8">
          {REGIONS.map((r, i) => (
            <Link key={r.name} href="/viec-lam" className="reg tilt rise" style={{ animationDelay: `${i * 0.08}s` }}>
              <Image className="reg-img" src={r.img} alt="" width={300} height={380} />
              <span className="reg-shade" />
              <span className="reg-chip">
                <i />
                {r.count} vị trí đang tuyển
              </span>
              <span className="reg-body">
                <span className="reg-name">{r.name}</span>
                <span className="reg-more">
                  Xem việc làm tại đây
                  <Icon name="arrowRight" size={15} strokeWidth={2.2} />
                </span>
              </span>
              <GoArrows className="reg-go" />
            </Link>
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <div className="rise px-4">
          <MobileHeading title="Làm việc gần nơi bạn sống" />
        </div>
        <div className="track mt-3.5">
          {REGIONS.map((r, i) => (
            <Link key={r.name} href="/viec-lam" className="lift rise flex w-[150px] flex-col text-left" style={{ animationDelay: `${i * 0.08}s` }}>
              <Image src={r.img} alt="" width={150} height={110} className="block h-[110px] w-[150px] rounded-[14px] object-cover" />
              <div className="mt-2 text-sm font-semibold">{r.name}</div>
              <div className="text-xs text-muted">{r.count} vị trí đang tuyển</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why SHB ---------------- */

/** Benefit icon tile; the pulse in .bn-ic is staggered per card via --d. */
function BenefitTile({ icon, index }: { icon: (typeof BENEFITS)[number]["icon"]; index: number }) {
  return (
    <span className="bn-ic flex size-12 items-center justify-center rounded-[14px]" style={{ "--d": `${index * 1.2}s` } as React.CSSProperties}>
      <Icon name={icon} size={22} />
    </span>
  );
}

/**
 * Cột trái dính (sticky) khi cuộn, cột phải là 4 card ảnh trái / chữ phải.
 * Ảnh stock hiện chỉ ~320px nên không dùng ảnh tràn card (sẽ mờ) – TODO(SHB): ảnh độ phân giải cao.
 */
export function WhySHB() {
  return (
    <section id="why" data-sec="why" className="why-sec">
      <div className="wrap why-grid">
        <div className="why-side">
          <h2 className="h2 rise" style={{ animationDelay: ".08s" }}>
            Nơi bạn được trao quyền để phát triển bền vững
          </h2>
          <p className="sub rise text-[17px] leading-7" style={{ animationDelay: ".14s" }}>
            Lộ trình rõ ràng, đào tạo bài bản và chế độ đãi ngộ cạnh tranh – để mỗi người SHB tự tin bứt phá.
          </p>
          <div className="why-stats">
            {STATS.map((st, i) => (
              <div key={st.l} className="why-stat rise" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="why-stat-n">
                  <Odometer value={st.v} base={i * 0.15} />
                </div>
                <div className="why-stat-l">{st.l}</div>
              </div>
            ))}
          </div>
          <div className="why-award rise">
            <b>#37</b>
            <span>
              Fortune Best Companies to Work For™<small>Đông Nam Á 2025</small>
            </span>
          </div>
        </div>
        <div className="why-list">
          {BENEFITS.map((b, i) => (
            <article key={b.t} className="why-card rise" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <div className="why-media">
                <Image className="why-img" src={b.img} alt="" width={320} height={240} />
              </div>
              <div className="why-body">
                <BenefitTile icon={b.icon} index={i} />
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- News + banner ---------------- */

export function NewsStories() {
  return (
    <section id="news" data-sec="news" className="bg-cream py-24">
      <div className="wrap">
        <div className="sec-head flex items-end justify-between">
          <div>
            <h2 className="h2 rise" style={{ animationDelay: ".08s" }}>
              Tin tức &amp; hoạt động
            </h2>
            <p className="sub rise" style={{ animationDelay: ".14s" }}>
              Cập nhật hoạt động đào tạo, gắn kết và cộng đồng của người SHB.
            </p>
          </div>
          <NewsAllButton />
        </div>
        <div className="g3 mt-10 grid grid-cols-3 gap-6">
          {ARTICLES.map((s, i) => (
            <Link key={s.slug} href={`/tin-tuc/${s.slug}`} className="card tilt rise flex flex-col overflow-hidden" style={{ animationDelay: `${(i % 3) * 0.1}s` }}>
              <div className="zoom">
                <Image src={s.img} alt="" width={384} height={220} className="block h-[220px] w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                  <span className="tag-unit">{s.k}</span>
                  <span className="text-[13px] text-subtle">{s.d}</span>
                </div>
                {/* tiêu đề clamp 3 dòng, mô tả clamp 2 dòng */}
                <div className="nw-t mt-3 text-lg leading-[26px] font-semibold">{s.t}</div>
                <div className="nw-desc mt-2 text-sm leading-[22px] text-muted">{s.desc}</div>
                <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-orange-ink">
                  Đọc tiếp
                  <Icon name="arrowRight" size={14} className="nudge" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Banner chiến dịch: 3 ảnh crossfade 15s (5s/ảnh), dừng ở ảnh 1 khi reduced-motion. */
export function BannerCarousel() {
  return (
    <div className="hb-car" role="region" aria-roledescription="carousel" aria-label="Banner SHB">
      {IMG.banners.map((b, i) => (
        <Image key={b.src} className={`hb-s hb-s${i + 1}`} src={b.src} alt={b.alt} width={1800} height={685} sizes="(max-width: 1200px) 100vw, 1200px" priority={i === 0} />
      ))}
      <div className="hb-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

/* ---------------- Banner + CV call-to-action ---------------- */

export function CtaBanner() {
  return (
    <section className="bg-cream pb-24">
      <div className="wrap rise mb-5">
        <BannerCarousel />
      </div>
      <div className="wrap rise cta-banner cta-row flex items-center justify-between gap-8 rounded-3xl px-12 py-9">
        <div className="relative flex min-w-0 flex-col gap-3">
          <div className="text-2xl leading-[34px] font-semibold">Chưa thấy việc hợp? Để SHB tìm giúp bạn.</div>
        </div>
        <CvCta />
      </div>
    </section>
  );
}
