import Image from "next/image";
import Link from "next/link";
import { CvCta } from "@/components/home/cv-cta";
import { GoArrows, Icon } from "@/components/ui/icons";
import { Odometer } from "@/components/ui/odometer";
import { MobileHeading, SectionHeading } from "@/components/ui/section-heading";
import { ARTICLES, BENEFITS, IMG, REGIONS, STATS } from "@/lib/data";

/* ---------------- Regions ---------------- */

export function Regions() {
  return (
    <section id="regions" className="bg-white pt-12 pb-24 max-md:bg-transparent max-md:pt-1 max-md:pb-7">
      <div className="wrap max-md:hidden">
        <SectionHeading eyebrow="VIỆC LÀM THEO KHU VỰC" title="Làm việc gần nơi bạn sống" />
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
          <MobileHeading eyebrow="VIỆC LÀM THEO KHU VỰC" title="Làm việc gần nơi bạn sống" />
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

function CheckTile({ small = false }: { small?: boolean }) {
  return (
    <span className={`flex shrink-0 items-center justify-center bg-orange/25 ${small ? "size-[34px] rounded-[10px]" : "size-11 rounded-xl bg-orange/20"}`}>
      <Icon name="check" size={small ? 16 : 20} stroke="#FFB880" />
    </span>
  );
}

export function WhySHB() {
  return (
    <section id="why" className="relative overflow-hidden bg-navy pt-24 pb-[72px] text-white max-md:pt-8 max-md:pb-7">
      <i aria-hidden="true" className="absolute -right-[260px] -bottom-[260px] size-[520px] rounded-full border-[64px] border-orange/90 max-md:hidden" />

      <div className="wrap relative grid grid-cols-[minmax(0,520fr)_minmax(0,616fr)] items-center gap-[clamp(32px,4.5vw,64px)] max-md:hidden">
        <div className="rise relative aspect-[520/560] w-full max-w-[520px]">
          <Image
            className="px absolute top-0 left-0 h-[78.6%] w-[69.2%] rounded-[20px] object-cover"
            data-px-anchor
            style={{ "--k": 0.06 } as React.CSSProperties}
            src={IMG.culture}
            alt="Văn hoá SHB"
            width={360}
            height={440}
          />
          <Image
            className="px absolute top-[46.4%] left-[46.2%] h-[53.6%] w-[53.8%] rounded-[20px] border-[6px] border-navy object-cover"
            data-px-anchor
            style={{ "--k": -0.07 } as React.CSSProperties}
            src={IMG.training}
            alt="Đào tạo tại SHB"
            width={280}
            height={300}
          />
          <div className="floaty absolute bottom-[4%] left-[4.6%] max-w-[62%] rounded-[14px] bg-orange px-4 py-3 shadow-[0_18px_40px_-16px_rgba(0,0,0,.5)]">
            <div className="text-2xl font-bold">#37</div>
            <div className="text-xs">Fortune Best Workplaces SEA 2025</div>
          </div>
        </div>
        <div>
          <SectionHeading
            dark
            eyebrow="VÌ SAO CHỌN SHB"
            title="Nơi bạn được trao quyền để phát triển bền vững"
            sub="Lộ trình rõ ràng, đào tạo bài bản và chế độ đãi ngộ cạnh tranh – để mỗi người SHB tự tin bứt phá."
          />
          <div className="mt-6">
            {BENEFITS.map((b, i) => (
              <div key={b.t} className="benefit rise" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                <CheckTile />
                <div>
                  <div className="text-[17px] font-semibold">{b.t}</div>
                  <div className="mt-0.5 text-sm text-lavender">{b.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap relative mt-14 grid grid-cols-4 gap-6 max-md:hidden">
        {STATS.map((s, i) => (
          <div key={s.l} className="rise border-t border-white/20 pt-5" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="flex text-[40px] leading-[48px] font-bold">
              <Odometer value={s.v} base={i * 0.15} />
            </div>
            <div className="text-sm text-lavender">{s.l}</div>
          </div>
        ))}
      </div>

      {/* phone */}
      <div className="md:hidden">
        <div className="rise px-4">
          <MobileHeading dark eyebrow="VÌ SAO CHỌN SHB" title="Nơi bạn được trao quyền để phát triển" />
          <Image className="rise mt-4 block h-[170px] w-full rounded-2xl object-cover" style={{ animationDelay: ".1s" }} src={IMG.culture} alt="Văn hoá SHB" width={358} height={170} />
        </div>
        <div className="track mt-3.5">
          {BENEFITS.map((b, i) => (
            <div key={b.t} className="rise w-60 rounded-2xl border border-white/15 bg-white/10 p-3.5" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <CheckTile small />
              <div className="mt-2.5 font-semibold">{b.t}</div>
              <div className="mt-1 text-xs text-lavender">{b.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- News ---------------- */

export function NewsStories() {
  const stories = ARTICLES.slice(0, 3);
  return (
    <section id="news" className="bg-surface py-24 max-md:pt-1 max-md:pb-7">
      <div className="wrap max-md:hidden">
        <div className="flex items-end justify-between">
          <SectionHeading eyebrow="ĐỜI SỐNG SHB" title="Tin tức & hoạt động" sub="Cập nhật hoạt động đào tạo, gắn kết và cộng đồng của người SHB." />
          <Link href="/tin-tuc" className="tap btn-outline">
            Xem tất cả tin tức
            <Icon name="arrowRight" size={16} className="nudge" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <Link key={s.slug} href={`/tin-tuc/${s.slug}`} className="card tilt rise block overflow-hidden" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="zoom">
                <Image src={s.img} alt="" width={384} height={220} className="block h-[220px] w-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span className="tag-unit">{s.k}</span>
                  <span className="text-[13px] text-subtle">{s.d}</span>
                </div>
                <div className="mt-3 text-lg leading-[26px] font-semibold">{s.t}</div>
                <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-orange-ink">
                  Đọc tiếp
                  <Icon name="arrowRight" size={14} className="nudge" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="md:hidden">
        <div className="rise flex items-end justify-between px-4">
          <MobileHeading eyebrow="ĐỜI SỐNG SHB" title="Tin tức & câu chuyện" />
          <Link href="/tin-tuc" className="tap flex items-center gap-1 text-[13px] font-bold text-orange-ink">
            Xem tất cả
            <Icon name="chevronRight" size={14} />
          </Link>
        </div>
        <div className="track mt-3.5">
          {stories.map((s, i) => (
            <Link key={s.slug} href={`/tin-tuc/${s.slug}`} className="lift rise w-[260px] overflow-hidden rounded-2xl border border-line bg-white" style={{ animationDelay: `${i * 0.1}s` }}>
              <Image src={s.img} alt="" width={260} height={130} className="block h-[130px] w-full object-cover" />
              <div className="p-3">
                <div className="text-[11px] text-muted">
                  {s.k} · {s.d}
                </div>
                <div className="mt-1 text-sm font-semibold">{s.t}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CV call-to-action banner ---------------- */

export function CtaBanner() {
  return (
    <section className="bg-surface pb-24 max-md:px-4 max-md:pb-7">
      <div className="wrap rise cta-banner flex items-center justify-between gap-8 rounded-3xl px-12 py-9 max-md:!w-full max-md:flex-col max-md:items-stretch max-md:gap-0 max-md:px-5 max-md:py-6">
        <div className="relative flex min-w-0 flex-col gap-3 max-md:gap-0">
          <div className="text-2xl leading-[34px] font-semibold max-md:text-lg max-md:leading-[26px]">Chưa thấy việc hợp? Để SHB tìm giúp bạn.</div>
          <div className="flex items-center gap-3 text-base leading-[26px] max-md:mt-3 max-md:gap-2.5 max-md:text-sm max-md:leading-5">
            <span className="avstack">
              {IMG.avatars.map((src, i) => (
                <Image key={src} src={src} alt="" width={36} height={36} className="size-9 border-2 border-orange max-md:size-8" style={{ animationDelay: `${0.25 + i * 0.08}s` }} />
              ))}
            </span>
            <span>
              <b className="inline-flex font-semibold">
                <Odometer value="1.200" />+
              </b>{" "}
              ứng viên đã nhận gợi ý việc làm tuần này
            </span>
          </div>
        </div>
        <CvCta />
      </div>
    </section>
  );
}
