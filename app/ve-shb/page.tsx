import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { AboutStats, ScrollToValuesButton, ServicesButton, ValuesGrid } from "@/components/about/about-client";
import { Footer } from "@/components/layout/footer";
import { NewsAllButton } from "@/components/news/news-all-button";
import { Icon } from "@/components/ui/icons";
import { ARTICLES, AWARD_LOGOS, IMG, VALUES, VISION_MISSION } from "@/lib/data";

export const metadata: Metadata = {
  title: "Về SHB",
  description: "Tổng quan về SHB: tầm nhìn, sứ mệnh, giá trị cốt lõi và các giải thưởng nhân sự.",
};

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Emblem Tầm nhìn / Sứ mệnh: 3 vòng tròn đồng tâm (orange-50 / 100 / 500) + glyph trắng. Các vòng hiện lần lượt khi hàng vào viewport. */
function Emblem({ icon }: { icon: "eye" | "heart" }) {
  return (
    <span className="vm-emb" aria-hidden="true">
      <svg viewBox="0 0 96 96" width="96" height="96">
        <circle className="e1" cx="48" cy="48" r="48" fill="#FFEDDE" />
        <circle className="e2" cx="48" cy="48" r="36" fill="#FFD8C2" />
        <circle className="e3" cx="48" cy="48" r="24" fill="#F37021" />
        {icon === "eye" ? (
          <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M36 48c4.5-7 9.5-10.5 12-10.5S55.5 41 60 48c-4.5 7-9.5 10.5-12 10.5S40.5 55 36 48z" />
            <circle cx="48" cy="48" r="3.6" fill="#fff" stroke="none" />
          </g>
        ) : (
          <path d="M48 57c-6.5-4.4-11-8-11-12.6 0-3.3 2.6-5.6 5.4-5.6 2.4 0 4.4 1.3 5.6 3.4 1.2-2.1 3.2-3.4 5.6-3.4 2.8 0 5.4 2.3 5.4 5.6C59 49 54.5 52.6 48 57z" fill="#fff" />
        )}
      </svg>
    </span>
  );
}

/** "[[cụm từ]]" trong câu → <em> có vạch marker cam vẽ dần khi vào viewport (CSS .vm-q em). */
function Highlighted({ text }: { text: string }) {
  return <>{text.split(/\[\[(.+?)\]\]/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}</>;
}

export default function AboutPage() {
  const stories = ARTICLES.slice(0, 3);
  return (
    <div className="ax">
      {/* ---------- Hero: parallax theo chuột (.mhero / .mp) ---------- */}
      <section className="ax-hero mhero" style={{ "--spot": "rgba(243,112,33,.16)" } as React.CSSProperties}>
        <span className="mp-spot" aria-hidden="true" />
        <span className="ax-mesh ax-mesh-1 mp" style={{ "--d": -60 } as React.CSSProperties} aria-hidden="true" />
        <span className="ax-mesh ax-mesh-2 mp" style={{ "--d": 50 } as React.CSSProperties} aria-hidden="true" />
        <span className="ax-grid mp" style={{ "--d": -12 } as React.CSSProperties} aria-hidden="true" />
        <div className="wrap ax-hero-in">
          <div className="ax-hero-copy">
            <nav className="ax-crumb" aria-label="Breadcrumb">
              <Link href="/">Trang chủ</Link>
              <span>/</span>
              <b>Về SHB</b>
            </nav>
            <h1 className="ax-title">
              <span className="ax-line">
                <span>Tổng quan</span>
              </span>
              <span className="ax-line">
                <span>
                  <em>về SHB</em>
                </span>
              </span>
            </h1>
            <p className="ax-lead">
              Thành lập năm 1993, tiền thân là Ngân hàng TMCP Nông thôn Nhơn Ái, SHB không ngừng mở rộng quy mô để trở thành một trong những ngân hàng tư nhân lớn nhất Việt Nam.
            </p>
            <div className="ax-acts">
              <Link href="/viec-lam" className="tap btn-primary magnet ax-btn">
                Khám phá việc làm
                <ArrowRight />
              </Link>
              <ScrollToValuesButton />
            </div>
          </div>
          <div className="ax-hero-media">
            <div className="ax-photo mp" style={{ "--d": 16 } as React.CSSProperties}>
              <Image src={IMG.hq} alt="Trụ sở SHB" width={560} height={640} priority />
            </div>
            <div className="ax-chip ax-chip-a mp" style={{ "--d": 44 } as React.CSSProperties}>
              <span className="ax-chip-n">#1</span>
              <span>
                <b>Ngành ngân hàng</b>
                <small>do người đi làm bình chọn 2026</small>
              </span>
            </div>
            <div className="ax-chip ax-chip-b mp" style={{ "--d": 30 } as React.CSSProperties}>
              <span className="ax-dot" />
              Từ 1993
            </div>
          </div>
        </div>
        <div className="wrap">
          <AboutStats />
        </div>
      </section>

      {/* ---------- Tầm nhìn & Sứ mệnh ---------- */}
      <section className="ax-vm vm2" id="tam-nhin">
        <i className="vm-arc a1" aria-hidden="true" />
        <i className="vm-arc a2" aria-hidden="true" />
        <div className="wrap">
          <div className="ax-sec-head">
            <h2 className="h2 rise">Tầm nhìn &amp; Sứ mệnh</h2>
          </div>
          <div className="vm-list">
            {VISION_MISSION.map((v, i) => (
              <article key={v.k} className="vm-row rise" style={{ animationDelay: `${i * 0.08}s` }}>
                <span className={`vm-wm ${v.wm === "“" ? "vm-wm-q" : ""}`} aria-hidden="true">
                  {v.wm}
                </span>
                <div className="vm-side">
                  <Emblem icon={v.icon} />
                  <div className="vm-lab">
                    <div>
                      <div className="vm-k">{v.k}</div>
                      <div className="vm-y">{v.y}</div>
                    </div>
                    <span className="vm-n">{v.n}</span>
                  </div>
                </div>
                <div className="vm-main">
                  <p className="vm-q">
                    <Highlighted text={v.q} />
                  </p>
                  <div className="vm-tags">
                    {v.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Giá trị cốt lõi ---------- */}
      <section className="ax-vals">
        <div className="wrap">
          <div className="ax-vals-head">
            <h2 className="rise">Các giá trị cốt lõi</h2>
            <p className="rise" style={{ animationDelay: ".06s" }}>
              Nhận diện thương hiệu mới năm 2026 là lời khẳng định cho sự kế thừa và nâng tầm hệ giá trị cốt lõi xuyên suốt của người SHB.
            </p>
          </div>
          <ValuesGrid>
            {VALUES.map((v, i) => (
              <article key={v.t} className="ax-val rise" tabIndex={0} style={{ animationDelay: `${(i % 3) * 0.08}s` }}>
                <span className="ax-val-wm" aria-hidden="true">
                  {v.t}
                </span>
                <span className="ax-val-n">0{i + 1}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </article>
            ))}
          </ValuesGrid>
          <div className="mt-10 flex justify-center">
            <ServicesButton />
          </div>
        </div>
      </section>

      {/* ---------- Giải thưởng: marquee 4 bộ lặp, translateX(-25%) ---------- */}
      <section className="ax-aw" id="giai-thuong">
        <div className="wrap text-center">
          <h2 className="h2 rise">Các giải thưởng nhân sự</h2>
          <p className="sub rise mx-auto mt-3 max-w-[640px]" style={{ animationDelay: ".06s" }}>
            Gia nhập SHB, bạn làm việc trong môi trường chuyên nghiệp, thân thiện và nhân văn, nơi con người được coi trọng và cơ hội phát triển luôn mở rộng.
          </p>
        </div>
        <div className="ax-marq" aria-label="Giải thưởng nhân sự">
          <div className="ax-marq-track">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="ax-marq-set" aria-hidden={k ? true : undefined}>
                {AWARD_LOGOS.map((a) => (
                  <figure key={a.n} className="ax-logo">
                    <span className="ax-logo-img">
                      {/* eslint-disable-next-line @next/next/no-img-element -- logo nhỏ, giữ tỉ lệ gốc */}
                      <img src={a.img} alt={k ? "" : a.n} />
                    </span>
                    <figcaption>
                      <b>{a.n}</b>
                      <small>{a.y}</small>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="wrap ax-feats">
          <article className="ax-feat rise">
            <Image src={IMG.culture} alt="" width={560} height={360} />
            <div className="ax-feat-c">
              <span className="ax-feat-big">#1</span>
              <h3>Ngành do người đi làm bình chọn 2026</h3>
              <p>Ngành ngân hàng và Khối doanh nghiệp vừa năm 2026</p>
            </div>
          </article>
          <article className="ax-feat rise" style={{ animationDelay: ".1s" }}>
            <Image src={IMG.training} alt="" width={560} height={360} />
            <div className="ax-feat-c">
              <span className="feat-heart" aria-hidden="true">
                <svg width="96" height="86" viewBox="0 0 112 100">
                  <defs>
                    <linearGradient id="fhA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#FFD8C2" />
                      <stop offset="1" stopColor="#F37021" />
                    </linearGradient>
                  </defs>
                  <path className="fh-p" d="M56 96C25 76 4 59 4 34 4 17 17 4 33 4c10 0 18 5 23 13C61 9 69 4 79 4c16 0 29 13 29 30 0 25-21 42-52 62z" fill="url(#fhA)" />
                  <path d="M24 30c1-8 6-13 13-14" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
                </svg>
                <i className="fh-s fh-s1" />
                <i className="fh-s fh-s2" />
              </span>
              <h3>Ngân hàng có nguồn nhân lực hạnh phúc</h3>
              <p>Môi trường làm việc nơi mỗi người được lắng nghe và phát triển</p>
            </div>
          </article>
        </div>
      </section>

      {/* ---------- Cập nhật mới ---------- */}
      <section className="bg-surface py-24">
        <div className="wrap">
          <div className="sec-head flex items-end justify-between">
            <h2 className="h2 rise">Cập nhật mới</h2>
            <NewsAllButton />
          </div>
          <div className="av-news">
            {stories.map((s, i) => (
              <Link key={s.slug} href={`/tin-tuc/${s.slug}`} className="card tilt rise flex flex-col overflow-hidden" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="zoom">
                  <Image src={s.img} alt="" width={384} height={200} className="block h-[200px] w-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="tag-unit">{s.k}</span>
                    <span className="text-[13px] text-subtle">{s.d}</span>
                  </div>
                  <div className="nw-t mt-3 text-lg leading-[26px] font-semibold">{s.t}</div>
                  <div className="nw-desc mt-2 text-sm leading-[22px] text-muted">{s.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="av-cta">
        <div className="wrap av-cta-in rise">
          <div>
            <h2>Viết tiếp hành trình cùng SHB</h2>
            <p>Hàng trăm vị trí đang chờ bạn trên khắp cả nước.</p>
          </div>
          <Link href="/viec-lam" className="tap btn-primary magnet">
            Gia nhập SHB ngay
            <Icon name="arrowRight" size={18} stroke="currentColor" />
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
