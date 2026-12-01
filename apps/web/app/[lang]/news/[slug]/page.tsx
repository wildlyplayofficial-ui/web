import type { Metadata } from "next";
import { demChu, newsDuocIndex } from "@/lib/chi-muc";
import { OG_VERSION, PETE } from "@/lib/brand";
import { authorByName, authorSchema } from "@/lib/authors";
import { AuthorByline } from "@/components/author-byline";
import Link from "next/link";
import { notFound } from "next/navigation";
import { baiQuaHan } from "@/lib/bai-qua-han";
import { KhoiDaKetThuc } from "@/components/khoi-da-ket-thuc";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getNewsItemBySlug, getHeadline, getBody, getKickoffByMatchId } from "@/lib/news";
import { getTeamHub } from "@/lib/teams";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { LocalDate } from "@/components/local-date";
import { KhoiLinkDuDoan } from "@/components/khoi-link-du-doan";
import { LocalKickoffTime } from "@/components/local-kickoff-time";
import { locales } from "@/lib/format";
import { buildAlternates, getDict, resolveLang, withLang, type Lang } from "@/lib/i18n";

// ISR (15/11): force-static để fetch no-store bên trong không kéo trang về dựng động mỗi lượt.
export const dynamic = "force-static";
// Không dựng sẵn slug nào lúc build: trang dựng lần đầu khi có người vào rồi giữ theo revalidate.
export async function generateStaticParams() {
  return [];
}
export const revalidate = 3600;

const BASE = "https://www.banhbong.net";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

// Meta description = đoạn đầu thân bài, tối đa 160 ký tự, cắt ở khoảng trắng.
// Trước đây cắt cứng 160 ký tự cả thân bài → meta lẹm sang "## Diễn biến" và đứt giữa chữ.
function metaFromBody(body: string): string {
  const lede = body
    .trim()
    .split(/\n\s*\n/)[0]
    .replace(/[#*_>`\[\]()!]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (lede.length <= 160) return lede;
  const cut = lede.slice(0, 159);
  const space = cut.lastIndexOf(" ");
  return (space > 80 ? cut.slice(0, space) : cut).replace(/[\s,;:.–-]+$/, "") + "…";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang: rawLang } = await params;
  const lang = resolveLang(rawLang);
  const item = await getNewsItemBySlug(slug);
  if (!item) return { title: "Not found" };

  const headline = getHeadline(item, lang);
  const body = getBody(item, lang);
  const description = body ? metaFromBody(body) : headline;

  // Bài "lịch đá HÔM NAY d-m" qua ngày là chữ "hôm nay" thành sai (audit 8/9:
  // bài 30/8 vẫn sống nguyên "hôm nay" khi đã 8/9). Qua ngày (giờ VN) → noindex
  // + đổi "hôm nay" trong <title> thành ngày cụ thể. Thân bài giữ nguyên —
  // người vào thẳng vẫn đọc; chỉ dọn phần Google nhìn.
  const staleDay = slug.match(/hom-nay-(\d{1,2})-(\d{1,2})/);
  let staleDate: string | null = null;
  if (staleDay) {
    const year = item.published_at
      ? new Date(item.published_at).getUTCFullYear()
      : new Date().getUTCFullYear();
    const slugDateUtc = Date.UTC(year, Number(staleDay[2]) - 1, Number(staleDay[1]));
    const vnNow = new Date(Date.now() + 7 * 3_600_000);
    const vnTodayUtc = Date.UTC(vnNow.getUTCFullYear(), vnNow.getUTCMonth(), vnNow.getUTCDate());
    if (vnTodayUtc > slugDateUtc) staleDate = `${staleDay[1]}/${staleDay[2]}`;
  }
  // "Hôm Nay 30/8" → "ngày 30/8" (headline thường đã kèm ngày ngay sau chữ
  // "hôm nay" — thay thẳng kẻo ra "ngày 30/8 30/8", dính thật bản đầu 8/9).
  const metaHeadline = staleDate
    ? headline.replace(/hôm nay\s*(?=\d{1,2}\s*[\/-]\s*\d{1,2})/gi, "ngày ").replace(/hôm nay/gi, `ngày ${staleDate}`)
    : headline;

  const canonical = `${BASE}${withLang(`/news/${slug}`, lang)}`;
  const alternates = buildAlternates(`/news/${slug}`, lang);

  return {
    title: metaHeadline,
    description,
    alternates: { canonical, languages: alternates.languages },
    // Bản tin đã bị bài mới hơn thay thế HOẶC bài "hôm nay" đã qua ngày: giấu
    // khỏi Google, GIỮ follow để vẫn dẫn được sang bài mới. Người đọc vào thẳng
    // vẫn xem bình thường.
    ...(item.noindex || staleDate || !newsDuocIndex(slug, item.published_at, demChu(body)) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: metaHeadline,
      description,
      type: "article",
      publishedTime: item.published_at ?? undefined,
      images: item.hero_card_url
        ? [{ url: item.hero_card_url, width: 1200, height: 630 }]
        : [{ url: `/api/og/news/${slug}?locale=${lang}&v=${OG_VERSION}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: headline,
      description,
    },
  };
}

function buildArticleSchema(
  headline: string,
  item: { published_at: string | null; byline: string },
  slug: string,
  lang: Lang,
) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline,
    // published_at có thể NULL (bản ghi đăng bằng script quên trường này — đã làm
    // sập /news ngày 2/9/2026). Bỏ HẲN hai khoá khỏi JSON-LD thay vì khai null:
    // Google bỏ qua trường thiếu, còn `"datePublished": null` là schema sai.
    ...(item.published_at
      ? { datePublished: item.published_at, dateModified: item.published_at }
      : {}),
    mainEntityOfPage: `${BASE}${withLang(`/news/${slug}`, lang)}`,
    author: authorSchema(item.byline || PETE),
    publisher: {
      "@type": "Organization",
      name: "banhbong.net",
      url: BASE,
      logo: { "@type": "ImageObject", url: `${BASE}/icons/icon-512x512.png` },
    },
  };
}

export default async function NewsDetail({ params }: Props) {
  const { slug, lang: rawLang } = await params;
  const lang = resolveLang(rawLang);
  const dict = getDict(lang);
  const item = await getNewsItemBySlug(slug);
  if (!item) notFound();

  const headline = getHeadline(item, lang);
  const body = getBody(item, lang);
  const kickoffUtc = item.match_id ? await getKickoffByMatchId(item.match_id) : null;
  const quaHan = baiQuaHan(slug, kickoffUtc, item.type);

  // JSON-LD: built from our own DB fields, JSON.stringify + escape ensures safety
  const schema = JSON.stringify(
    buildArticleSchema(headline, item, slug, lang),
  ).replace(/</g, "\\u003c");

  return (
    <article className="mx-auto max-w-[720px] px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />

      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: dict.news.title, url: "/news" },
          { name: headline, url: `/news/${slug}` },
        ]}
      />

      <Link
        href={withLang("/news", lang)}
        className="text-sm text-muted transition-colors hover:text-brand"
      >
        &larr; {dict.news.backToNews}
      </Link>

      <header className="mt-6">
        <h1 className="font-display text-3xl font-bold leading-tight md:text-4xl">
          {headline}
        </h1>
        <p className="mt-3 text-sm text-muted">
          {/* Ngày đăng ghim theo giờ VN — giờ toà soạn. Để nó chạy theo máy người
              xem thì máy chủ in ngày khác trình duyệt, và Google đọc bản máy chủ. */}
          <LocalDate
            iso={item.published_at ?? ""}
            locale={locales[lang]}
            format="long"
            timeZone="Asia/Ho_Chi_Minh"
          />
          {" \u00b7 "}<AuthorByline name={item.byline || PETE} lang={lang} />
        </p>
        {kickoffUtc && (
          <p className="mt-1 text-sm text-muted">
            &#9917; <LocalKickoffTime iso={kickoffUtc} showDate />
          </p>
        )}
      </header>

      {quaHan && <KhoiDaKetThuc tin={quaHan} lang={lang} />}

      <div className="mt-6 overflow-hidden rounded-card">
        <img
          src={item.hero_card_url || `/api/og/news/${slug}?locale=${lang}&v=${OG_VERSION}`}
          alt={headline}
          width={1200}
          height={630}
          className="w-full"
          loading="eager"
        />
      </div>

      <hr className="my-6 border-line" />

      {body ? (
        <div className="prose-md mt-8">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              table: ({ children }) => (
                <div className="table-wrap"><table>{children}</table></div>
              ),
            }}
          >
            {body.replace(/^\s*[-*]{3,}\s*\n/gm, "")}
          </ReactMarkdown>
        </div>
      ) : (
        <p className="mt-8 text-muted">{dict.news.empty}</p>
      )}

      {/* Internal links */}
      <nav className="mt-8 flex flex-wrap gap-3 text-xs">
        {/* Dẫn về hub CLB bài này nhắc tới. Hai tác dụng: người đọc xem tiếp tin
            cùng đội, và Googlebot có đường đi tới hub — hub mới mở hôm nay, chưa
            được Google biết tới nên rất cần link trỏ vào. */}
        {(item.teams ?? []).map((slug) => {
          const hub = getTeamHub(slug);
          if (!hub) return null;
          return (
            <Link
              key={slug}
              href={withLang(`/doi/${slug}`, lang)}
              className="rounded-full border border-brand/40 bg-brand-dim/30 px-3 py-1.5 font-semibold text-brand transition-colors hover:border-brand"
            >
              {hub.name} &rarr;
            </Link>
          );
        })}
        <Link href={withLang("/news", lang)} className="rounded-full border border-line px-3 py-1.5 font-semibold text-muted transition-colors hover:text-brand">
          {dict.news.title} &rarr;
        </Link>
        <Link href={withLang("/analysis", lang)} className="rounded-full border border-line px-3 py-1.5 font-semibold text-muted transition-colors hover:text-brand">
          {dict.nav.analysis} &rarr;
        </Link>
        <Link href={withLang("/competitions", lang)} className="rounded-full border border-line px-3 py-1.5 font-semibold text-muted transition-colors hover:text-brand">
          {dict.nav.standings} &rarr;
        </Link>
      </nav>

      <KhoiLinkDuDoan chu={`/news/${slug}`} lang={lang} />

      <p className="mt-10 border-t border-line pt-4 text-xs text-muted">
        {authorByName(item.byline)?.disclosure ?? dict.watching.disclosureWatching}
      </p>
    </article>
  );
}
