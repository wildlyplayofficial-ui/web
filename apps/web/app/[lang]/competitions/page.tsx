import type { Metadata } from "next";
import { OG_VERSION } from "@/lib/brand";
import { NOINDEX_FOLLOW } from "@/lib/chi-muc";
import Link from "next/link";
import { duongHubGiai } from "@/lib/duong-hub-giai";
import { buildAlternates, getDict, resolveLang, withLang } from "@/lib/i18n";
import { getStandingsCompetitions } from "@/lib/standings-extra";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { fetchCompetitionTable } from "@/lib/standings";
import { dongDanDau, duDoanCuaGiai } from "@/lib/giai-dan-dau";
import { hubCuaGiai } from "@/lib/giai-hub";

export const revalidate = 3600;

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const dict = getDict(lang);
  // 28/11: tựa "Bảng xếp hạng" + mô tả 49 ký tự quá ngắn trên kết quả Google.
  const title = lang === "vi" ? "Bảng xếp hạng, lịch thi đấu các giải bóng đá" : dict.standings.title;
  const description =
    lang === "vi"
      ? "Bảng xếp hạng, lịch thi đấu và phong độ 5 trận gần nhất của từng giải bóng đá, cập nhật mỗi giờ. Kèm đường dẫn tới trang dự đoán tỷ số theo giải."
      : dict.standings.subtitle;
  return {
    title,
    description,
    openGraph: {
      locale: "vi_VN",
      title: `${title} | banhbong.net`,
      description,
      images: [{ url: `/api/og/editorial?title=${encodeURIComponent("Các Giải Đấu")}&subtitle=${encodeURIComponent("Bảng xếp hạng, lịch thi đấu và dự đoán theo giải")}&v=${OG_VERSION}`, width: 1200, height: 630 }],
    },
    alternates: buildAlternates("/competitions", lang),
    // 7/12: mục lục ~380 chữ chỉ trích BXH từng giải → noindex,follow + rút khỏi sitemap (hub /competitions/{slug} vẫn index).
    robots: NOINDEX_FOLLOW,
  };
}

const COMP_COLORS: Record<string, { border: string; bg: string; text: string }> = {
  "world-cup-2026": { border: "border-brand/40", bg: "bg-brand-dim/30", text: "text-brand" },
  mls: { border: "border-blue-400/40", bg: "bg-blue-400/10", text: "text-blue-400" },
  "liga-mx": { border: "border-emerald-400/40", bg: "bg-emerald-400/10", text: "text-emerald-400" },
};

const DEFAULT_COLORS = { border: "border-line", bg: "bg-card", text: "text-muted" };

export default async function CompetitionsHub({ params }: Props) {
  const lang = resolveLang((await params).lang);
  const dict = getDict(lang);
  const competitions = await getStandingsCompetitions();
  const active = competitions.filter((c) => c.status === "active" && c.slug);
  // 16/11: trang chỉ còn ~62 chữ. Mỗi giải thêm 1 dòng đội đầu bảng (số thật từ BXH, đã đệm 1 giờ);
  // lỗi hoặc bảng rỗng → không hiện gì.
  const danDau = lang === "vi"
    ? await Promise.all(active.map((c) => fetchCompetitionTable(c.livescoreId).then(dongDanDau).catch(() => null)))
    : active.map(() => null);
  // Giải có hub: thêm 1 câu từ data/giai-hub.json (máy kéo FotMob/FPL) — vua phá lưới + số cầu thủ có thể vắng.
  const soLieuHub = (slug: string): string | null => {
    const d = lang === "vi" ? hubCuaGiai(slug)?.data : null;
    const vua = d?.top.ban[0];
    if (!d || !vua || !d.vongXong) return null;
    const ghiBan = `Sau vòng ${d.vongXong}, ${vua.ten} (${vua.doi}) ghi nhiều bàn nhất với ${vua.gt} bàn`;
    // Số cũ: danh sách vắng mặt không còn đúng cho vòng tới nên không nhắc.
    if (d.ngayChot) return `${ghiBan}.`;
    const vang = d.vang.reduce((n, x) => n + x.ds.length, 0);
    return `${ghiBan}; ${vang} cầu thủ có thể vắng mặt.`;
  };

  return (
    <div className="mx-auto max-w-[800px] px-5 pb-12">
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: dict.standings.title, url: "/competitions" }]} />
      <section className="py-12 text-center">
        <h1 className="gradient-text font-display text-4xl font-bold">{dict.standings.title}</h1>
        <p className="mt-3 text-muted">{dict.standings.subtitle}</p>
        {lang === "vi" && (
          <p className="mx-auto mt-4 max-w-[600px] text-sm leading-relaxed text-ink">
            {"Mỗi giải có bảng xếp hạng, lịch thi đấu và phong độ 5 trận gần nhất, cập nhật mỗi giờ. Tỷ số dự đoán và Over/Under từng trận nằm ở trang "}
            <Link href={withLang("/du-doan", lang)} className="font-semibold text-brand hover:underline">dự đoán bóng đá hôm nay</Link>
            {", chia theo giải."}
          </p>
        )}
      </section>

      {active.length === 0 ? (
        <div className="rounded-card border border-line bg-card px-6 py-16 text-center text-muted">
          {dict.standings.empty}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {active.map((comp, i) => {
            const colors = COMP_COLORS[comp.slug] ?? DEFAULT_COLORS;
            const dd = lang === "vi" ? duDoanCuaGiai(comp.slug) : null;
            const hubCau = soLieuHub(comp.slug);
            return (
              <div key={comp.id}>
              <Link
                href={withLang(`/competitions/${comp.slug}`, lang)}
                className={`group flex items-center justify-between rounded-card border ${colors.border} ${colors.bg} p-6 transition-colors hover:border-brand/60`}
              >
                <div>
                  <h2 className="font-display text-xl font-bold transition-colors group-hover:text-brand">
                    {comp.name}
                  </h2>
                  {comp.season && (
                    <p className="mt-1 text-sm text-muted">{comp.season}</p>
                  )}
                </div>
                <span className={`shrink-0 font-display text-sm font-semibold ${colors.text}`}>
                  {dict.nav.standings} &rarr;
                </span>
              </Link>
              {(danDau[i] || hubCau || dd) && (
                <p className="mt-2 px-1 text-sm leading-relaxed text-muted">
                  {danDau[i] && <span className="text-ink">{danDau[i]} </span>}
                  {hubCau && <span className="text-ink">{hubCau} </span>}
                  {dd && (
                    <Link href={withLang(duongHubGiai(dd.slug, `/du-doan/${dd.slug}`), lang)} className="font-semibold text-brand hover:underline">
                      {`Dự đoán ${dd.ten}`}
                    </Link>
                  )}
                </p>
              )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
