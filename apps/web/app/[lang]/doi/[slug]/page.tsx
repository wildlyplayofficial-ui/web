import type { Metadata } from "next";
import { OG_VERSION } from "@/lib/brand";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildAlternates, PUBLIC_LANGS, resolveLang, withLang, type Lang } from "@/lib/i18n";
import { getNewsByTeam, getHeadline, type NewsItem } from "@/lib/news";
import { getAnalysisByTeam } from "@/lib/analysis-articles";
import type { AnalysisArticle } from "@/lib/types";
import { baiDungDoi, getTeamHub, TEAM_HUBS } from "@/lib/teams";
import { BaiTuyenVietNam, LichTuyenVietNam } from "@/components/bai-tuyen-viet-nam";
import { demBaiHub } from "@/lib/hub-doi";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { locales } from "@/lib/format";
import { doiDuocIndex } from "@/lib/chi-muc";
import { DuDoanVietNam } from "@/components/du-doan-viet-nam";

/* eslint-disable @next/next/no-img-element */

export const revalidate = 3600;

export function generateStaticParams() {
  // Chỉ dựng bản tiếng Việt. /en /th /es đã 301 về VI từ 23/8 nên 3 bản kia là
  // trang dựng ra không ai tới được — và layout cha cũng chỉ khai mỗi 'vi'.
  return PUBLIC_LANGS.flatMap((lang) => TEAM_HUBS.map((t) => ({ lang, slug: t.slug })));
}

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Nhãn theo ngôn ngữ trang — giữ trong file để khỏi phình interface i18n. */
const LABELS: Record<
  Lang,
  { home: string; about: (t: string) => string; sub: (t: string) => string; empty: string; allNews: string; otherTeams: string }
> = {
  vi: {
    home: "Trang chủ",
    about: (t) => `Tin & Nhận định ${t}`,
    sub: (t) => `Tin chuyển nhượng, nhận định trước trận và kết quả mới nhất của ${t}.`,
    empty: "Chưa có bài nào cho đội này.",
    allNews: "Tất cả tin",
    otherTeams: "Đội khác",
  },
  en: {
    home: "Home",
    about: (t) => `${t} — News & Analysis`,
    sub: (t) => `Latest ${t} transfer news, match previews and results.`,
    empty: "No articles yet for this team.",
    allNews: "All news",
    otherTeams: "Other teams",
  },
  th: {
    home: "หน้าแรก",
    about: (t) => `${t} — ข่าว & บทวิเคราะห์`,
    sub: (t) => `ข่าวย้ายทีม พรีวิว และผลการแข่งขันล่าสุดของ ${t}`,
    empty: "ยังไม่มีบทความสำหรับทีมนี้",
    allNews: "ข่าวทั้งหมด",
    otherTeams: "ทีมอื่น",
  },
  es: {
    home: "Inicio",
    about: (t) => `${t} — Noticias y Análisis`,
    sub: (t) => `Últimas noticias de fichajes, previas y resultados de ${t}.`,
    empty: "Aún no hay artículos para este equipo.",
    allNews: "Todas las noticias",
    otherTeams: "Otros equipos",
  },
};

/** 20/12: "Tin & Nhận định Việt Nam" không nói đây là trang đội tuyển, không có chữ "lịch" — hub VN có tựa riêng. */
const TUYEN_VN = {
  tua: "Đội tuyển Việt Nam: lịch 2027, đối đầu, nhận định",
  h1: "Đội tuyển Việt Nam: lịch thi đấu, đối đầu, nhận định",
  moTa: "Lịch tuyển Việt Nam 2027: FIFA Days, bảng E Asian Cup với Hàn Quốc, UAE, Yemen. Kèm lịch sử đối đầu, thành tích và nhận định trước trận.",
};

function fmtDate(iso: string | null, lang: Lang): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat(locales[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date(iso));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLang(rawLang);
  const team = getTeamHub(slug);
  if (!team) return {};
  const L = LABELS[lang];
  // Noindex khi chưa đủ bài (tránh trang mỏng dìm site) — tự bật index khi đủ.
  const { du: dense } = await demBaiHub(team, lang);
  const tua = slug === "vietnam" ? TUYEN_VN.tua : L.about(team.name);
  const moTa = slug === "vietnam" ? TUYEN_VN.moTa : L.sub(team.name);
  return {
    title: tua,
    description: moTa,
    alternates: buildAlternates(`/doi/${slug}`, lang),
    // 14/11: hub CLB chỉ là danh sách link (mỏng) → noindex; chỉ hub trong doiDuocIndex còn index.
    robots: { index: dense && doiDuocIndex(slug), follow: true },
    openGraph: {
      locale: "vi_VN",
      title: `${tua} | banhbong.net`,
      description: moTa,
      images: team.crest ? [{ url: team.crest }] : undefined,
    },
  };
}

type Row = { key: string; url: string; title: string; date: string | null; img: string | null };

export default async function TeamHub({ params }: Props) {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLang(rawLang);
  const team = getTeamHub(slug);
  if (!team) notFound();
  const L = LABELS[lang];

  const [news, analysis] = await Promise.all([getNewsByTeam(slug, 40), getAnalysisByTeam(slug, 40)]);
  const rows: Row[] = [
    ...news.map(
      (n: NewsItem): Row => ({
        key: `n-${n.id}`,
        url: withLang(`/news/${n.slug}`, lang),
        title: getHeadline(n, lang),
        date: n.published_at,
        img: n.hero_card_url,
      }),
    ),
    ...analysis.map(
      (a: AnalysisArticle): Row => ({
        key: `a-${a.slug}`,
        url: withLang(`/analysis/${a.slug}`, lang),
        title: a.title,
        date: a.published_at ?? null,
        img: a.hero_image ?? `/api/og/analysis/${a.slug}?locale=${lang}&v=${OG_VERSION}`,
      }),
    ),
  ]
    .filter((r) => baiDungDoi(team, r.title))
    .sort((x, y) => (y.date ?? "").localeCompare(x.date ?? ""));

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: L.home, url: withLang("/", lang) },
          { name: team.name, url: withLang(`/doi/${slug}`, lang) },
        ]}
      />
      <div className="mx-auto max-w-[1100px] px-5">
        <header className="flex items-center gap-4 py-8">
          {team.crest && (
            <img src={team.crest} alt="" width={64} height={64} className="h-16 w-16 shrink-0 object-contain" />
          )}
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">{slug === "vietnam" ? TUYEN_VN.h1 : L.about(team.name)}</h1>
            <p className="mt-1 text-sm text-muted">{slug === "vietnam" ? TUYEN_VN.moTa : L.sub(team.name)}</p>
          </div>
        </header>

        {slug === "vietnam" && <DuDoanVietNam lang={lang} />}
        {slug === "vietnam" && <LichTuyenVietNam lang={lang} />}
        {slug === "vietnam" && <BaiTuyenVietNam lang={lang} />}

        {/* Hub VN đã có lịch + hồ sơ ở trên: không có tin thì thôi, không báo "Chưa có bài". */}
        {rows.length === 0 ? (
          slug !== "vietnam" && <p className="py-10 text-muted">{L.empty}</p>
        ) : (
          <div className="grid gap-4 pb-10 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((r) => (
              <Link
                key={r.key}
                href={r.url}
                prefetch={false}
                className="group overflow-hidden rounded-card border border-line bg-card transition-colors hover:border-brand/30"
              >
                {r.img && <img src={r.img} alt="" width={1200} height={630} className="w-full" loading="lazy" />}
                <div className="p-4">
                  <time className="text-xs text-muted">{fmtDate(r.date, lang)}</time>
                  <p className="mt-1.5 line-clamp-2 font-display text-sm font-bold leading-snug transition-colors group-hover:text-brand">
                    {r.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        <nav className="flex flex-wrap items-center gap-3 pb-14 text-xs">
          <Link
            href={withLang("/news", lang)}
            className="rounded-full border border-line px-3 py-1.5 font-semibold text-muted transition-colors hover:text-brand"
          >
            {L.allNews} &rarr;
          </Link>
          <span className="text-muted">·</span>
          <span className="font-semibold text-muted">{L.otherTeams}:</span>
          {TEAM_HUBS.filter((t) => t.slug !== slug).map((t) => (
            <Link
              key={t.slug}
              href={withLang(`/doi/${t.slug}`, lang)}
              className="rounded-full border border-line px-3 py-1.5 font-semibold text-muted transition-colors hover:text-brand"
            >
              {t.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
