import type { Metadata } from "next";
import { OG_VERSION } from "@/lib/brand";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BoothSection } from "@/components/booth-section";
import { MatchCommentary } from "@/components/match-commentary";
import { PickCard } from "@/components/pick-card";
import { WatchingTeaser } from "@/components/watching-teaser";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { MatchFacts } from "@/components/match-facts";
import { getBoothForPick } from "@/lib/booth-data";
import { findInSeason, getMatchContext } from "@/lib/match-context";
import { buildMatchSlug, getMatchBySlug, getThesisTranslations, getVoteCounts, SLUG_ALIASES } from "@/lib/data";
import { teamFlag } from "@/lib/flags";
import { teamBadge } from "@/lib/team-badges";
import { formatKickoff, formatMatchDay } from "@/lib/format";
import { conDaDuoc, kenhTheoMaHoacTen } from "@/lib/kenh-phat-song";
import { buildAlternates, getDict, resolveLang, withLang, type Lang } from "@/lib/i18n";
import type { MatchData } from "@/lib/types";

// ISR: không có generateStaticParams/force-static thì Next 16 coi route [slug] là động (ƒ):
// đo 8/12 trả `private, no-cache, no-store` + MISS mọi lượt. Cùng khuôn blog/analysis (#384).
export const dynamic = "force-static";
export async function generateStaticParams() {
  return [];
}
export const revalidate = 300;

const BASE = "https://www.banhbong.net";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Thiếu generateStaticParams thì Next coi trang là động: `revalidate` mất tác dụng,
// mỗi lượt xem (kể cả bot) chạy một function. Mảng rỗng = dựng lúc có người mở rồi đệm.
export const dynamic = "force-static";
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang: rawLang } = await params;
  const lang = resolveLang(rawLang);
  const match = await getMatchBySlug(slug);
  if (!match) {
    // Trận chỉ có trong lịch mùa (chưa có pick/watching) hoặc slug không khớp tên
    // đội trong DB (canada-vs-bosnia-and-herzegovina 12/6) vẫn render 200 với
    // MatchFacts phía dưới, nhưng metadata rơi về "Not found": không canonical,
    // title/og lấy của trang chủ (đo 25/8 — cả trang EPL tháng 9 cũng dính).
    // Dựng title + canonical từ slug, đúng cách trang đang tự parse để render.
    const vsIdx = slug.indexOf("-vs-");
    const dateMatch = slug.match(/(\d{4}-\d{2}-\d{2})$/);
    if (vsIdx < 0 || !dateMatch) return { title: "Not found" };
    const deslug = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    const homeName = deslug(slug.slice(0, vsIdx));
    const awayName = deslug(slug.slice(vsIdx + 4, slug.length - dateMatch[1].length - 1));
    if (!homeName || !awayName) return { title: "Not found" };
    const title = `${homeName} vs ${awayName} \u2014 Nhận định, dự đoán & kết quả`;
    const description = `${homeName} vs ${awayName}. Nhận định, dự đoán, phân tích kèo và kết quả trận đấu trên banhbong.net.`;

    // Nhánh này nhận MỌI ngày trong địa chỉ. Đo 2/9/2026 trên trận Ipswich–Liverpool:
    // sáu địa chỉ 2/9 … 7/9 đều trả 200 và đều TỰ NHẬN mình là bản chính → mỗi trận
    // đẻ ra vô số trang na ná cho Google. Nới lỏng ngày là cố ý (slug cũ lệch một
    // hôm so với lịch), nên KHÔNG chặn người bấm link — chỉ dọn phần Google nhìn:
    //   · ngày không khớp trận nào trong lịch mùa → đừng lập chỉ mục
    //   · khớp nhưng lệch ngày → trỏ về ĐÚNG một bản chính (không tự nhận)
    // Không đặt cả noindex lẫn canonical trên cùng một trang — hai tín hiệu đá nhau.
    const found = findInSeason(
      slug.slice(0, vsIdx),
      slug.slice(vsIdx + 4, slug.length - dateMatch[1].length - 1),
      dateMatch[1],
    );
    if (!found) {
      return { title, description, robots: { index: false, follow: true } };
    }
    // 12/11: lịch mùa còn `provisional` thì NGÀY trong lịch chỉ là ngày tạm (La Liga/
    // Serie A ghi cả vòng vào Chủ nhật 22/11 15:00 chờ chốt), còn ngày trong slug đến
    // từ giờ đá thật của CSDL — trang …-2026-11-21 từng tự khai bản chính …-2026-11-22
    // (ngày tạm) là tự chỉ sang trang không ai link. Ngày tạm thì canonical giữ ĐÚNG
    // ngày của slug; chỉ lịch đã chốt (`provisional === false`, cùng mốc tin giờ đá ở
    // lib/match-context.ts) mới được kéo slug lệch ngày về bản chính.
    const ngayChinh = found.hit.provisional === false ? found.hit.date : dateMatch[1];
    const canonicalSlug = buildMatchSlug(
      found.hit.homeName, found.hit.awayName, `${ngayChinh}T${found.hit.time}:00Z`,
    );
    // Trang lịch-mùa CHÍNH CHỦ (slug = bản chính) nhưng chưa có pick/nội dung
    // thật = trang mỏng (~160 từ khung + BXH auto). 318 trang kiểu này kẹt
    // "Discovered – currently not indexed" và ngốn crawl budget (GSC 8/9,
    // Peter duyệt). Noindex + BỎ canonical (không đặt cả hai — hai tín hiệu đá
    // nhau); vẫn follow. Có pick là rơi vào nhánh `match` bên dưới → index lại.
    if (canonicalSlug === slug) {
      return { title, description, robots: { index: false, follow: true } };
    }
    return {
      title,
      description,
      alternates: buildAlternates(`/match/${canonicalSlug}`, lang),
    };
  }

  const title = `${match.homeTeam} vs ${match.awayTeam} \u2014 Nhận định, dự đoán & kết quả`;
  const description = `${match.homeTeam} vs ${match.awayTeam} \u2014 ${match.league}. Nhận định, dự đoán, phân tích kèo và kết quả trận đấu trên banhbong.net.`;
  const ogImage = `/api/og/match/${slug}?v=${OG_VERSION}`;

  // Trận chưa có bài = trang mỏng (~160 từ) — noindex từ 10/9. 14/11 gọn sitemap (Peter
  // chốt): trang trận CÓ bài cũng chỉ ~200 chữ (bài thật nằm ở /analysis, /blog) → MỌI trang
  // /match noindex,follow; sitemap không nộp /match nào (xem app/sitemap.ts).

  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: { title: `${title} | banhbong.net`, description, locale: "vi_VN", images: [{ url: ogImage, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: `${title} | banhbong.net`, description, images: [{ url: ogImage, width: 1200, height: 630 }] },
    alternates: buildAlternates(`/match/${slug}`, lang),
  };
}

function buildSportsEventSchema(match: MatchData) {
  return {
    "@context": "https://schema.org", "@type": "SportsEvent",
    name: `${match.homeTeam} vs ${match.awayTeam}`, startDate: match.kickoffUtc,
    location: { "@type": "Place", name: match.league || "Football" },
    competitor: [{ "@type": "SportsTeam", name: match.homeTeam }, { "@type": "SportsTeam", name: match.awayTeam }],
    organizer: { "@type": "Organization", name: "banhbong.net", url: BASE },
  };
}

function canonicalSlug(slug: string): string | null {
  let changed = false; let out = slug;
  for (const [alias, canonical] of Object.entries(SLUG_ALIASES)) {
    if (out.includes(alias)) { out = out.replace(alias, canonical); changed = true; }
  }
  return changed ? out : null;
}

/** Khối "Xem trận này ở đâu" — dùng cho CẢ HAI nhánh của trang.
 *
 *  Đo 9/9/2026: khối này chỉ hiện trên nhánh CÓ nội dung biên tập. Trang trận
 *  chưa có pick/watching/bài thì `getMatchBySlug` trả null, rơi xuống nhánh rỗng,
 *  và nhánh đó KHÔNG có khối kênh — trong khi đó mới là phần đông trang /match.
 *  Ví dụ thật: crystal-palace-vs-ipswich-town-2026-09-12 không có, còn
 *  brighton-hove-albion-vs-arsenal-2026-09-19 (đã có bài) thì có.
 */
function KhoiKenh({ kickoffUtc, maGiai, league, lang }: {
  kickoffUtc: string | null | undefined;
  maGiai: string | null | undefined;
  league: string | null | undefined;
  lang: Lang;
}) {
  // Tra theo MÃ GIẢI trước — đo 9/9: trang trận sắp đá đều có league RỖNG,
  // tra theo tên giải thôi thì khối này hiện trên 0 trang.
  const kenh = conDaDuoc(kickoffUtc) ? kenhTheoMaHoacTen(maGiai, league) : null;
  if (!kenh) return null;
  return (
    <section className="mt-8 rounded-card border border-line bg-card p-4 shadow-card">
      <h2 className="font-display text-lg font-bold">Xem trận này ở đâu</h2>
      <p className="mt-2 text-sm text-ink">
        Kênh: <span className="font-semibold">{kenh.kenh}</span>
      </p>
      <p className="mt-1 text-sm text-muted">{formatKickoff(kickoffUtc as string, lang)}</p>
      {kenh.bai && (
        <Link
          href={withLang(`/analysis/${kenh.bai}`, lang)}
          className="mt-3 inline-block text-sm font-semibold text-brand transition-colors hover:text-ink"
        >
          {kenh.linkChu}{" "}&rarr;
        </Link>
      )}
    </section>
  );
}

export default async function MatchPage({ params }: Props) {
  const { slug, lang: rawLang } = await params;
  const canonical = canonicalSlug(slug);
  if (canonical) permanentRedirect(`/match/${canonical}`);
  const lang = resolveLang(rawLang);
  const dict = getDict(lang);
  const match = await getMatchBySlug(slug);

  if (!match) {
    const vsIdx = slug.indexOf("-vs-");
    if (vsIdx < 0) notFound();
    const homePart = slug.slice(0, vsIdx);
    const rest = slug.slice(vsIdx + 4);
    const dateMatch = rest.match(/(\d{4}-\d{2}-\d{2})$/);
    if (!dateMatch) notFound();
    const datePart = dateMatch[1];
    const awayPart = rest.slice(0, rest.length - datePart.length - 1);
    const deslug = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    const homeName = deslug(homePart); const awayName = deslug(awayPart);
    const hf = teamFlag(homeName); const af = teamFlag(awayName);
    const hb = teamBadge(homeName); const ab = teamBadge(awayName);
    // Trận chưa có nội dung biên tập vẫn phải dày: lấy lịch, bảng xếp hạng, phong
    // độ, đối đầu, xác suất thị trường từ dữ liệu thật. Trước đây nhánh này chỉ
    // in tên hai đội + "chưa có nội dung" = 96 chữ, và KHÔNG có cả SportsEvent
    // (đo 23/8, 350 trang như vậy đang để index) — đúng thứ Google phạt tay.
    const ctx = await getMatchContext(homePart, awayPart, datePart);
    const emptySchema = ctx
      ? JSON.stringify({
          "@context": "https://schema.org", "@type": "SportsEvent",
          name: `${ctx.homeTeam} vs ${ctx.awayTeam}`, startDate: ctx.kickoffUtc,
          eventStatus: "https://schema.org/EventScheduled",
          location: { "@type": "Place", name: ctx.venue || ctx.competitionId },
          competitor: [
            { "@type": "SportsTeam", name: ctx.homeTeam },
            { "@type": "SportsTeam", name: ctx.awayTeam },
          ],
          organizer: { "@type": "Organization", name: "banhbong.net", url: BASE },
        }).replace(/</g, "\\u003c")
      : null;
    return (
      <article className="mx-auto max-w-[720px] px-5 py-12">
        {emptySchema && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: emptySchema }} />
        )}
        <Link href={withLang("/", lang)} className="text-sm text-muted transition-colors hover:text-brand">&larr; {dict.match.backToMatches}</Link>
        <header className="mt-6">
          <p className="text-sm text-muted">{ctx
            ? formatKickoff(ctx.kickoffUtc, lang)
            : formatMatchDay(datePart + "T00:00:00Z", lang)}</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
            {hb ? <img src={hb} alt="" width={28} height={28} className="mr-1.5 inline-block h-7 w-7 object-contain align-[-5px]" /> : hf ? <span className="mr-1.5">{hf}</span> : null}{homeName} <span className="text-muted">vs</span> {ab ? <img src={ab} alt="" width={28} height={28} className="mr-1.5 inline-block h-7 w-7 object-contain align-[-5px]" /> : af ? <span className="mr-1.5">{af}</span> : null}{awayName}
          </h1>
        </header>
        <KhoiKenh kickoffUtc={ctx?.kickoffUtc ?? `${datePart}T00:00:00Z`}
                  maGiai={ctx?.competitionId} league={null} lang={lang} />
        {ctx
          ? <MatchFacts ctx={ctx} lang={lang} />
          : <div className="mt-8 rounded-card border border-line bg-card px-6 py-12 text-center"><p className="text-muted">{dict.match.noContent}</p></div>}
      </article>
    );
  }

  const pickIds = match.picks.map((p) => p.id);
  const [votes, translations, boothEntries, ctx] = await Promise.all([
    getVoteCounts(pickIds),
    getThesisTranslations(pickIds),
    // Same Booth as /play so both URLs carry the same match content (Nick 3/7)
    match.picks.length > 0 ? getBoothForPick(match.picks[0].id) : Promise.resolve([]),
    // Trang có dòng watching nhưng chưa có bài vẫn mỏng (đo 23/8: 96 chữ) — dữ
    // liệu thật từ lịch/kèo bù vào, và có ích cả khi trang đã có nội dung.
    getMatchContext(match.homeTeam, match.awayTeam, match.kickoffUtc.slice(0, 10)),
  ]);
  const homeFlag = teamFlag(match.homeTeam); const awayFlag = teamFlag(match.awayTeam);
  const homeBadge = teamBadge(match.homeTeam); const awayBadge = teamBadge(match.awayTeam);
  const schema = JSON.stringify(buildSportsEventSchema(match)).replace(/</g, "\\u003c");

  const postsBySlug = new Map<string, (typeof match.posts)[number]>();
  for (const post of match.posts) {
    const existing = postsBySlug.get(post.slug);
    if (!existing || (post.lang === lang && existing.lang !== lang)) {
      if (post.lang === lang || post.lang === "en") postsBySlug.set(post.slug, post);
    }
  }
  const postmortemArticle = [...postsBySlug.values()].find((p) => p.type === "post-mortem");
  const uniquePosts = [...postsBySlug.values()].filter((p) => p.type !== "post-mortem");

  return (
    <article className="mx-auto max-w-[720px] px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: dict.nav.matches, url: "/matches" }, { name: `${match.homeTeam} vs ${match.awayTeam}`, url: `/match/${slug}` }]} />
      <Link href={withLang("/", lang)} className="text-sm text-muted transition-colors hover:text-brand">&larr; {dict.match.backToMatches}</Link>

      <header className="mt-6">
        <p className="text-sm text-muted">{match.league}{match.league ? " \u00b7 " : ""}{formatKickoff(match.kickoffUtc, lang)}</p>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
          {homeBadge ? <img src={homeBadge} alt="" width={28} height={28} className="mr-1.5 inline-block h-7 w-7 object-contain align-[-5px]" /> : homeFlag ? <span className="mr-1.5">{homeFlag}</span> : null}{match.homeTeam} <span className="text-muted">vs</span> {awayBadge ? <img src={awayBadge} alt="" width={28} height={28} className="mr-1.5 inline-block h-7 w-7 object-contain align-[-5px]" /> : awayFlag ? <span className="mr-1.5">{awayFlag}</span> : null}{match.awayTeam}
        </h1>
        {match.picks.some((p) => p.home_score !== null) && (() => {
          const pick = match.picks.find((p) => p.home_score !== null)!;
          const isSettled = ["won", "lost", "push"].includes(pick.status);
          return (<div className="mt-3 flex items-center gap-3">
            <span className="font-display text-2xl font-bold text-ink">{pick.home_score}&ndash;{pick.away_score}</span>
            {isSettled && (<span className={`rounded-md px-2 py-0.5 text-xs font-bold ${pick.status === "won" ? "bg-brand/10 text-brand" : pick.status === "lost" ? "bg-loss/10 text-loss" : "bg-muted/10 text-muted"}`}>{pick.status.toUpperCase()}{pick.units_pl !== null && ` ${pick.units_pl > 0 ? "+" : ""}${pick.units_pl}u`}</span>)}
            {pick.odds_close !== null && (<span className="text-xs text-muted">CLV: {pick.odds_publish} &rarr; {pick.odds_close}</span>)}
          </div>);
        })()}
      </header>

      <KhoiKenh kickoffUtc={match.kickoffUtc} maGiai={ctx?.competitionId} league={match.league} lang={lang} />

      {match.picks.length > 0 && (<section className="mt-8"><h2 className={match.picks[0].author === "scout" ? "mb-3 font-display text-lg font-bold text-scout" : "mb-3 font-display text-lg font-bold"}>{match.picks[0].author === "scout" ? dict.match.scoutPick : dict.match.curatorPick}</h2><div className="flex flex-col gap-4">{match.picks.map((pick) => (<PickCard key={pick.id} pick={pick} lang={lang} votes={votes[pick.id]} thesisText={translations[pick.id]?.[lang] ?? pick.thesis} hideLinks />))}</div></section>)}

      {match.picks.length > 0 && match.picks[0].fixture_id > 0 && (<MatchCommentary fixtureId={match.picks[0].fixture_id} homeTeam={match.homeTeam} awayTeam={match.awayTeam} pick={match.picks[0]} lang={lang} />)}

      <BoothSection entries={boothEntries} lang={lang} />

      {match.picks.length > 0 && ["won", "lost", "push"].includes(match.picks[0].status) && (
        <section className="mt-6 rounded-card border border-line bg-card p-4 shadow-card">
          <h3 className="text-xs font-medium tracking-wider text-muted uppercase">{lang === "vi" ? "Tổng kết sau trận" : "Post-match review"}</h3>
          {postmortemArticle ? (<><p className="mt-2 text-sm text-ink">{postmortemArticle.meta_description}</p>{match.picks[0].status === "lost" && (match.picks[0] as unknown as { loss_type?: string }).loss_type && (<p className="mt-2 text-xs text-muted">{lang === "vi" ? "Kiểu thua: " : "Loss type: "}<span className="font-medium text-ink">{(match.picks[0] as unknown as { loss_type: string }).loss_type.replace(/-/g, " ")}</span></p>)}<Link href={withLang(`/analysis/${postmortemArticle.slug}`, lang)} className="mt-3 inline-block text-sm font-semibold text-brand transition-colors hover:text-ink">{dict.match.readReview} &rarr;</Link></>
          ) : (match.picks[0] as unknown as { postmortem_approved?: string }).postmortem_approved ? (<><p className="mt-2 text-sm text-ink whitespace-pre-line">{(match.picks[0] as unknown as { postmortem_approved: string }).postmortem_approved.replace(/\*\*/g, "").replace(/\*/g, "")}</p>{match.picks[0].status === "lost" && (match.picks[0] as unknown as { loss_type?: string }).loss_type && (<p className="mt-2 text-xs text-muted">{lang === "vi" ? "Kiểu thua: " : "Loss type: "}<span className="font-medium text-ink">{(match.picks[0] as unknown as { loss_type: string }).loss_type.replace(/-/g, " ")}</span></p>)}</>
          ) : (<p className="mt-2 text-sm text-muted italic">{lang === "vi" ? (match.picks[0].author === "scout" ? "Đang chờ Trợ lý AI tổng kết nhận định này." : "Đang chờ Chú Tám Banh tổng kết nhận định này.") : match.picks[0].author === "scout" ? "Review pending \u2014 the Scout will review this play." : "Review pending \u2014 the Curator will review this play."}</p>)}
        </section>
      )}

      {match.watching && (<section className="mt-8"><h2 className={match.watching.author === "scout" ? "mb-3 font-display text-lg font-bold text-scout" : "mb-3 font-display text-lg font-bold"}>{match.watching.author === "scout" ? dict.match.scoutWatch : dict.match.curatorWatch}</h2><WatchingTeaser items={[match.watching]} lang={lang} hideLinks /></section>)}

      {uniquePosts.length > 0 && (<section className="mt-8"><h2 className="mb-3 font-display text-lg font-bold">{dict.match.articles}</h2><ul className="flex flex-col gap-3">{uniquePosts.map((post) => (<li key={post.id} className="rounded-card border border-line bg-card p-4 shadow-card"><span className="mb-1 inline-block rounded-md bg-card px-2 py-0.5 text-xs font-semibold uppercase text-muted">{post.type}</span><p className="font-display font-bold"><Link href={withLang(`/analysis/${post.slug}`, lang)} className="transition-colors hover:text-brand">{post.title}</Link></p><Link href={withLang(`/analysis/${post.slug}`, lang)} className="mt-1 inline-block text-sm font-semibold text-brand transition-colors hover:text-ink">{dict.match.readArticle} &rarr;</Link></li>))}</ul></section>)}

      {ctx && <MatchFacts ctx={ctx} lang={lang} />}

      {!ctx && !match.watching && match.picks.length === 0 && uniquePosts.length === 0 && (<div className="mt-8 rounded-card border border-line bg-card px-6 py-12 text-center"><p className="text-muted">{dict.match.noContent}</p></div>)}
    </article>
  );
}
