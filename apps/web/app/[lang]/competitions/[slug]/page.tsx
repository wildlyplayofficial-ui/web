import type { Metadata } from "next";
import { OG_VERSION } from "@/lib/brand";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildAlternates, getDict, resolveLang, withLang } from "@/lib/i18n";
import { isFeatureEnabled } from "@/lib/data";
import { fetchCompetitionTable, type StandingTeam } from "@/lib/standings";
import { getCompetitionForm, getKnockoutRounds, getStandingsCompetitions } from "@/lib/standings-extra";
import { GroupTableWithTabs } from "@/components/standings-tabs";
import { LeagueTable } from "@/components/standings-league";
import { KnockoutBracket, MatchCard } from "@/components/knockout-bracket";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { CompetitionNews } from "@/components/competition-news";
import { getAnalysisArticleBySlug, getAnalysisList } from "@/lib/analysis-articles";
import { COMPETITION_LOGOS, localizedCompetitionName } from "@/lib/competition-logos";
import { cungGiai } from "@/lib/giai-cua-bai";
import { giaiBxhDuocIndex, laBaiTru, NOINDEX_FOLLOW } from "@/lib/chi-muc";
import { khopBangTong, tinhBxhSan, tinhBxhTong } from "@/lib/bxh-san";
import { tranCuaGiai } from "@/lib/bxh-san-tai";
import { KhoiTipGiai } from "@/components/trang-tip-giai";
import { DuDoanVongToi } from "@/components/giai-du-doan-vong-toi";
import { tomTatBanThang } from "@/lib/bxh-ban-thang";
import { HubGiai } from "@/components/giai-hub/hub-giai";
import { duDoanTheoNgay, hubCuaGiai, muaGiai } from "@/lib/giai-hub";
import { taiDuDoan } from "@/lib/du-doan-tai";
import { homNayVN } from "@/lib/ket-qua";
import { Khoi } from "@/components/giai-hub/khoi";
import { KhoiThongSoGiai } from "@/components/thong-so/trang";
import { KhoiFormGiai } from "@/components/thong-so/trang-form";
import { NEO_PHONG_DO, NEO_THONG_SO } from "@/lib/duong-hub-giai";
import { giaiXgTuSlug } from "@/lib/xg-doi";

// 10 phút (trước 3600): bản dựng lúc build có thể rỗng nếu nhà cung cấp chập chờn, phải tự lành nhanh.
export const revalidate = 600;
// Dựng nguội gọi nhiều lượt nhà cung cấp (bảng + lịch sử + phong độ): cho thêm thời gian để khỏi bị cắt giữa chừng.
export const maxDuration = 60;

/** League palette for competition OG cards (spec §1: hubs use league colors). */
const LEAGUE_COLORS: Record<string, string> = {
  "world-cup-2026": "#56042c",
  mls: "#1b2a4a",
  "liga-mx": "#1a472a",
  "premier-league": "#3d195b",
  bundesliga: "#d3010d",
  "la-liga": "#ee8707",
  "ligue-1": "#091c3e",
  "serie-a": "#1a439a",
  "champions-league": "#0e1e3d",
};

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

// Prerender active competition slugs at build so the first visit is instant
// (ISR keeps them fresh via `revalidate`). Feature-flagged/inactive slugs stay
// on-demand — `dynamicParams` is left at its default (true) for this segment.
export async function generateStaticParams() {
  const competitions = await getStandingsCompetitions().catch(() => []);
  return competitions
    .filter((c) => c.status === "active" && c.slug)
    .map((c) => ({ slug: c.slug }));
}

async function resolveCompetition(slug: string) {
  // KHÔNG nuốt lỗi thành []: nguồn dữ liệu lỗi mà trả [] là notFound() → trang giải
  // thật ra 404 và bị ISR giữ. Để lỗi nổi lên thì Next giữ bản tốt cũ (19/11).
  const competitions = await getStandingsCompetitions();
  return competitions.find((c) => c.slug === slug) ?? null;
}

/** Giờ Việt Nam dạng "20:05 10/9/2026" — dùng cho mốc cập nhật dưới bảng. */
function capNhatVN(): string {
  const f = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit", minute: "2-digit",
    day: "numeric", month: "numeric", year: "numeric",
  });
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.hour}:${p.minute} ${p.day}/${p.month}/${p.year}`;
}

/**
 * Một câu tóm tắt bảng (bản VI) cho đoạn mở đầu + meta description: đội đầu bảng,
 * khoảng cách với đội nhì, nhóm cuối bảng. Chỉ dùng cho bảng phẳng một nhóm
 * (Ngoại hạng Anh, La Liga…); bảng chia nhóm hoặc chưa đá trận nào → null.
 */
function tomTatBang(rows: StandingTeam[], compName: string): string | null {
  if (rows.length < 4 || new Set(rows.map((r) => r.groupName).filter(Boolean)).size > 1) return null;
  const bang = rows.slice().sort((a, b) => a.rank - b.rank);
  const [nhat, nhi, ba] = bang;
  if (bang.every((r) => r.played === 0)) return null;
  // Có đội đá sớm/đá bù thì số trận lệch nhau: không ghi số vòng, tránh báo vòng chưa diễn ra.
  const moc = bang.every((r) => r.played === nhat.played) ? `sau ${nhat.played} vòng` : "hiện tại";
  const cach = nhat.points - nhi.points;
  const dau = cach === 0
    ? `${nhat.name} và ${nhi.name} cùng ${nhat.points} điểm ở hai vị trí đầu`
    : `${nhat.name} dẫn đầu với ${nhat.points} điểm, hơn ${nhi.name} ${cach} điểm`;
  const cuoi = bang[bang.length - 1];
  return `Bảng xếp hạng ${compName} ${moc}: ${dau}, ${ba.name} thứ ba (${ba.points} điểm); ${cuoi.name} đứng cuối với ${cuoi.points} điểm. Kèm lịch thi đấu giờ Việt Nam, phong độ 5 trận và dự đoán tỷ số từng trận.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLang(rawLang);
  const dict = getDict(lang);
  const comp = await resolveCompetition(slug);
  if (!comp) return { title: dict.standings.title };

  // Tên bản địa hoá: bản VI dùng "Ngoại hạng Anh"/"Cúp C1" để bắt cầu tìm kiếm VN.
  const compName = localizedCompetitionName(slug, comp.name, lang);
  // Bản VI (14/11): GSC — trang đứng hạng 73, "đã thu thập nhưng chưa lập chỉ mục".
  // Tiêu đề mang mùa + "lịch thi đấu & dự đoán"; mô tả nêu đội đầu bảng thật
  // (bảng đã đệm 1 giờ trong fetchCompetitionTable) để mỗi giải một mô tả riêng.
  // Hub 5 giải lớn (Peter 15/11, theo Google Trends VN: "lịch thi đấu", "kết quả" được tìm nhiều hơn "dự đoán").
  const hub = lang === "vi" ? hubCuaGiai(slug) : null;
  if (hub) {
    const mua = muaGiai();
    const bang = await fetchCompetitionTable(comp.livescoreId).catch(() => []);
    const dau = bang.slice().sort((a, b) => a.rank - b.rank)[0];
    const tieuDe = `Lịch thi đấu, kết quả, bảng xếp hạng ${compName} ${mua} | banhbong.net`;
    const moTa = [
      `Lịch thi đấu ${compName}${hub.data.vongToi ? ` vòng ${hub.data.vongToi}` : ""} giờ Việt Nam, kết quả${hub.data.vongXong ? ` vòng ${hub.data.vongXong}` : ""} và bảng xếp hạng ${compName} ${mua}`,
      dau && dau.played > 0 ? `: ${dau.name} dẫn đầu với ${dau.points} điểm.` : ".",
      " Kèm dự đoán tỷ số, chấn thương, top ghi bàn.",
    ].join("");
    return {
      title: { absolute: tieuDe },
      description: moTa,
      alternates: buildAlternates(`/competitions/${slug}`, lang),
      openGraph: {
        locale: "vi_VN",
        title: tieuDe,
        description: moTa,
        images: [{ url: `/api/og/editorial?title=${encodeURIComponent(compName)}&subtitle=${encodeURIComponent("Lịch thi đấu, kết quả, bảng xếp hạng")}&color=${encodeURIComponent(LEAGUE_COLORS[slug] ?? "")}&v=${OG_VERSION}`, width: 1200, height: 630 }],
      },
    };
  }
  const title = lang === "vi"
    ? `${dict.standings.titleFor.replace("{name}", compName)}${comp.season ? ` ${comp.season}` : ""}, lịch thi đấu & dự đoán`
    : dict.standings.titleFor.replace("{name}", compName);
  const goc = dict.standings.descriptionFor
    .replace("{name}", compName)
    .replace("{season}", comp.season ?? "");
  const bangLoi = await fetchCompetitionTable(comp.livescoreId)
    // Nguồn NÉM cả khi bảng rỗng (": rỗng") — rỗng thật thì noindex, lỗi mạng thì giữ index.
    .catch((e: unknown) => (e instanceof Error && e.message.endsWith(": rỗng") ? [] : null));
  const bangMeta = bangLoi ?? [];
  const description = (lang === "vi" ? tomTatBang(bangMeta, compName) : null) ?? goc;
  return {
    title,
    ...(bangLoi === null || giaiBxhDuocIndex(slug, bangLoi.length) ? {} : { robots: NOINDEX_FOLLOW }),
    description,
    alternates: buildAlternates(`/competitions/${slug}`, lang),
    openGraph: {
      locale: "vi_VN",
      title: `${title} | banhbong.net`,
      description,
      images: [{ url: `/api/og/editorial?title=${encodeURIComponent(compName)}&subtitle=${encodeURIComponent("Bảng xếp hạng, lịch thi đấu và dự đoán")}&color=${encodeURIComponent(LEAGUE_COLORS[slug] ?? "")}&v=${OG_VERSION}`, width: 1200, height: 630 }],
    },
  };
}

export default async function StandingSlugPage({ params }: Props) {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLang(rawLang);
  const dict = getDict(lang);

  const comp = await resolveCompetition(slug);
  if (!comp) notFound();
  // Tên bản địa hoá (bản VI: "Ngoại hạng Anh"/"Cúp C1") — dùng cho H1 + breadcrumb.
  const compName = localizedCompetitionName(slug, comp.name, lang);

  // Visibility: active OR feature flag standings_<slug_underscored>
  const flagKey = `standings_${slug.replace(/-/g, "_")}`;
  const flagEnabled = await isFeatureEnabled(flagKey);
  if (comp.status !== "active" && !flagEnabled) notFound();

  // P1: knockout bracket is WC-only. TODO(P3): replace this magic-number check
  // with a `format` column on competitions ("groups_knockout" | "league" |
  // "league_playoff") when MLS/Liga MX playoff brackets land.
  const isWorldCup = comp.livescoreId === 362;

  // The Champions League / Europa League / Relegation legend only applies to the
  // top-5 European leagues. MLS/Liga MX (and anything else) use playoffs, not
  // European cups, so their table renders without that misleading legend.
  const EURO_LEAGUES = new Set(["premier-league", "la-liga", "serie-a", "bundesliga", "ligue-1"]);
  const showQualification = EURO_LEAGUES.has(slug);

  // fixtureDays đã bỏ 10/9: getCompetitionFixtures() được gọi rồi gán vào biến mà
  // không dùng ở đâu trong tệp này — lịch nằm ở tab /fixtures riêng. Mỗi lượt dựng
  // lại trang tốn thừa một lượt gọi API.
  const [tableRows, knockoutRounds, formMap, deskArticles, tranDaDa] = await Promise.all([
    fetchCompetitionTable(comp.livescoreId).catch(() => []),
    isWorldCup ? getKnockoutRounds(comp.livescoreId).catch(() => []) : Promise.resolve([]),
    // livescore's table has no form for leagues — derive it from results.
    isWorldCup ? Promise.resolve<Record<string, string>>({}) : getCompetitionForm(comp.livescoreId).catch((): Record<string, string> => ({})),
    // 300 = cùng tham số với hub /du-doan → dùng chung bản đệm. Khối "bài
    // mới" vẫn chỉ xét 30 bài mới nhất như cũ; khối "trang trụ" xét hết.
    getAnalysisList(300),
    // Bảng sân nhà / sân khách tính từ các trận đã đá (chỉ giải châu Âu, bảng phẳng).
    showQualification ? tranCuaGiai(comp.livescoreId).catch(() => tranCuaGiai(comp.livescoreId)).catch(() => []) : Promise.resolve([]),
  ]);

  // Khớp bài ↔ giải theo cột league tự do: xem lib/giai-cua-bai.ts.
  //
  // Chỉ hiện ở bản VI: `analysis_articles` mới có một cột `title`/`body`, toàn
  // bộ bài Desk hiện viết tiếng Việt. Nick đã báo lỗi tiêu đề tiếng Việt lòi ra
  // trang tiếng Anh — bỏ chốt này khi bài có cột đa ngôn ngữ.
  const baiCuaGiai = (lang === "vi" ? deskArticles : []).filter((a) => cungGiai(a.league, comp.name));
  const compArticles = baiCuaGiai.filter((a) => deskArticles.indexOf(a) < 30).slice(0, 3);
  // Trang trụ của giải (lịch cả mùa / xem ở đâu / mấy giờ) — 9/11: trang giải
  // trỏ thẳng vào chúng, bài đó trỏ ngược về đây (analysis/[slug]).
  const trangTru = baiCuaGiai.filter((a) => laBaiTru(a.slug) && !compArticles.includes(a));

  // Backfill the empty API form with the computed last-5 results.
  // Nguồn bảng xếp hạng trả rỗng (giải châu Âu) → dựng bảng từ các trận đã đá.
  const bangGoc = tableRows.length === 0 && showQualification && tranDaDa.length > 0 ? tinhBxhTong(tranDaDa) : tableRows;
  const rows = bangGoc.map((r) => (r.form ? r : { ...r, form: formMap[r.name] ?? "" }));

  // Group by groupName when multiple distinct values exist
  const distinctGroups = new Set(rows.map((r) => r.groupName).filter(Boolean));
  const hasGroups = distinctGroups.size > 1;

  const groupMap = new Map<string, typeof rows>();
  for (const row of rows) {
    const key = row.groupName || "";
    const list = groupMap.get(key) ?? [];
    list.push(row);
    groupMap.set(key, list);
  }

  const sortedRows = rows.slice().sort((a, b) => a.rank - b.rank);
  const tomTat = !isWorldCup && !hasGroups ? tomTatBang(sortedRows, compName) : null;
  const banThang = lang === "vi" && !isWorldCup ? tomTatBanThang(sortedRows, compName) : null;

  // Chỉ hiện tab sân nhà / sân khách khi cộng hai bảng ra đúng bảng tổng ở mọi đội.
  const tenDoi = sortedRows.map((r) => r.name);
  const sanNha = tinhBxhSan(tranDaDa, "nha", tenDoi);
  const sanKhach = tinhBxhSan(tranDaDa, "khach", tenDoi);
  const coSan = !hasGroups && khopBangTong(sortedRows, sanNha, sanKhach);
  const tabLabels = lang === "vi" ? { all: "Tất cả", home: "Sân nhà", away: "Sân khách" } : undefined;

  // Hub 5 giải lớn + Cúp C1 (Peter duyệt mẫu 15/11): bản VI, bảng phẳng, giải có khối trong data/giai-hub.json.
  // 16/11: trước chốt thêm showQualification (chỉ 5 giải quốc nội) nên Cúp C1 rơi về trang cũ dù đã được 301 về đây.
  const hub = lang === "vi" && !hasGroups ? hubCuaGiai(slug) : null;
  if (hub) {
    const { hang } = await taiDuDoan();
    const [nhat, nhi] = sortedRows;
    // 16/11 gộp trang giải: /form/{giai} + /thong-so/{giai} 301 về đây, nội dung gắn thành hai khối.
    const xg = giaiXgTuSlug(hub.giai.slug);
    return (
      <>
        <BreadcrumbJsonLd
          items={[
            { name: "Trang chủ", url: "/" },
            { name: dict.standings.title, url: "/competitions" },
            { name: compName, url: `/competitions/${slug}` },
          ]}
        />
        <HubGiai
          lang={lang}
          compName={compName}
          mua={muaGiai()}
          giai={hub.giai}
          data={hub.data}
          ngay={duDoanTheoNgay(hang, hub.giai, homNayVN())}
          dauBang={nhat && nhi && nhat.played > 0 ? { nhat: { ten: nhat.name, diem: nhat.points }, nhi: { ten: nhi.name, diem: nhi.points }, vong: sortedRows.every((r) => r.played === nhat.played) ? nhat.played : null, coSan } : null}
          tenBang={sortedRows.map((r) => r.name)}
          bai={baiCuaGiai.filter((a) => !laBaiTru(a.slug)).slice(0, 4)}
          trangTru={baiCuaGiai.filter((a) => laBaiTru(a.slug))}
          soLieuDoi={
            xg && (
              <>
                <Khoi id={NEO_PHONG_DO} tieuDe={`Phong độ ${compName} 5 trận gần nhất`}>
                  <KhoiFormGiai g={xg} />
                </Khoi>
                <Khoi id={NEO_THONG_SO} tieuDe={`Thông số đội ${compName}: xG, bàn thắng, sạch lưới`}>
                  <KhoiThongSoGiai g={xg} />
                </Khoi>
              </>
            )
          }
          bang={
            sortedRows.length > 0 ? (
              <>
                <LeagueTable
                  teams={sortedRows}
                  labels={dict.standings}
                  showQualification={showQualification}
                  sanNha={coSan ? sanNha : undefined}
                  sanKhach={coSan ? sanKhach : undefined}
                  tabLabels={tabLabels}
                />
                <p className="mt-3 text-[13px] text-muted">{`Cập nhật ${capNhatVN()} (giờ Việt Nam)`}</p>
              </>
            ) : (
              <p className="rounded-card border border-line bg-card p-4 text-sm text-muted">{dict.standings.empty}</p>
            )
          }
        />
      </>
    );
  }

  // Fully finished rounds drop below the group tables (Nick's request 3/7)
  // so the bracket up top only shows rounds still in play/upcoming. Keep
  // everything up top while no round is active (e.g. tournament over).
  const isRoundFinished = (r: (typeof knockoutRounds)[number]) =>
    r.matches.every((m) => m.finished);
  const hasActiveRound = knockoutRounds.some((r) => !isRoundFinished(r));
  const archivedRounds = hasActiveRound ? knockoutRounds.filter(isRoundFinished) : [];
  const activeRounds = hasActiveRound
    ? knockoutRounds.filter((r) => !isRoundFinished(r))
    : knockoutRounds;

  // Thẻ tin ở trang giải thường có trích đoạn → chỉ kéo thân bài của đúng 3 bài này.
  const tinCoThan = (await Promise.all(compArticles.map((a) => getAnalysisArticleBySlug(a.slug)))).filter((a) => a !== null);

  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-12">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: dict.standings.title, url: "/competitions" },
          { name: compName, url: `/competitions/${slug}` },
        ]}
      />
      <section className="py-12 text-center">
        <div className="flex items-center justify-center gap-4">
          {COMPETITION_LOGOS[slug] && (
            <img
              src={COMPETITION_LOGOS[slug]}
              alt=""
              aria-hidden="true"
              className="h-16 w-16 flex-shrink-0 object-contain"
            />
          )}
          {/* H1 phải mang từ khoá "bảng xếp hạng" — trước 10/9 chỉ ghi tên giải
              ("Ngoại hạng Anh") trong khi <title> đã là "Bảng xếp hạng Ngoại hạng Anh".
              Đo 10/9: trang không có heading nào chứa cụm người ta thực sự gõ. */}
          <h1 className="gradient-text font-display text-4xl font-bold">
            {dict.standings.titleFor.replace("{name}", compName)}
          </h1>
        </div>
        {comp.season && (
          <p className="mt-3 text-muted">
            {dict.standings.seasonNote.replace("{season}", comp.season)}
          </p>
        )}
        {/* Intro hub SEO: đoạn giới thiệu chứa từ khoá "nhận định [giải]" (bản VI).
            TH để trống nên tự bỏ qua (chờ người Thái soi). */}
        {dict.standings.hubIntro && (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            {dict.standings.hubIntro.replace("{name}", compName)}
          </p>
        )}
        {/* 14/11: đoạn mở đầu có số thật từ chính bảng bên dưới (đầu bảng, cách biệt,
            cuối bảng) — trước đó đoạn intro giống hệt nhau ở mọi giải, chỉ đổi tên. */}
        {lang === "vi" && tomTat && (
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink">
            {tomTat}{" "}
            <Link href={withLang(`/competitions/${slug}/fixtures`, lang)} className="text-brand hover:underline">
              {`Lịch thi đấu ${compName} theo giờ Việt Nam`}
            </Link>
            {" · "}
            <Link href={withLang(`/competitions/${slug}/form`, lang)} className="text-brand hover:underline">
              {`Phong độ các đội`}
            </Link>
          </p>
        )}
      </section>

      {/* Tabs — hidden for WC. Label localize qua dict (trước hardcode tiếng Anh —
          Jane flag 28/7). Tái dùng key sẵn cho cả 4 lang: nav.standings/schedule/form. */}
      {!isWorldCup && (
        <nav className="mb-8 flex justify-center gap-2">
          <span className="rounded-full border border-brand/40 bg-brand-dim px-4 py-1.5 text-sm font-semibold text-brand">
            {dict.nav.standings}
          </span>
          <Link href={withLang(`/competitions/${slug}/fixtures`, lang)} className="rounded-full border border-line bg-card px-4 py-1.5 text-sm font-semibold text-muted transition-colors hover:text-ink">
            {dict.standings.schedule}
          </Link>
          <Link href={withLang(`/competitions/${slug}/form`, lang)} className="rounded-full border border-line bg-card px-4 py-1.5 text-sm font-semibold text-muted transition-colors hover:text-ink">
            {dict.standings.form}
          </Link>
        </nav>
      )}

      {rows.length === 0 && knockoutRounds.length === 0 ? (
        <div className="rounded-card border border-line bg-card px-6 py-16 text-center text-muted">
          {dict.standings.empty}
        </div>
      ) : isWorldCup ? (
        <>
          {/* Knockout bracket first (Nick's request 2/7): during knockout phase
              it's the content users come for; group tables are reference. */}
          <KnockoutBracket rounds={activeRounds} knockoutLabel={dict.standings.knockout} />
          {/* WC groups layout: filter out 3rd teams aggregate */}
          {(() => {
            const thirdTeams = [...groupMap.entries()].filter(([g]) =>
              g.toLowerCase().includes("3rd"),
            );
            const groups = [...groupMap.entries()].filter(
              ([g]) => !g.toLowerCase().includes("3rd"),
            );
            return (
              <>
                {/* mt-12 only when the bracket rendered above (it has no bottom margin) */}
                <div className={`grid gap-6 md:grid-cols-2${knockoutRounds.length > 0 ? " mt-12" : ""}`}>
                  {groups
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([group, teams]) => (
                      <GroupTableWithTabs
                        key={group}
                        group={group}
                        teams={teams.sort((a, b) => a.rank - b.rank)}
                        labels={dict.standings}
                      />
                    ))}
                </div>
                {thirdTeams.length > 0 && (
                  <div className="mt-8">
                    {thirdTeams.map(([group, teams]) => (
                      <GroupTableWithTabs
                        key={group}
                        group={group}
                        teams={teams.sort((a, b) => a.rank - b.rank)}
                        labels={dict.standings}
                      />
                    ))}
                  </div>
                )}
                {archivedRounds.length > 0 && (
                  <section className="mt-12">
                    <h2 className="mb-6 text-center font-display text-2xl font-bold">
                      {dict.standings.knockoutFinished}
                    </h2>
                    {archivedRounds.map((r) => (
                      <div key={r.round} className="mt-6 first:mt-0">
                        <h3 className="mb-3 text-center font-display text-sm font-semibold uppercase tracking-wide text-muted">
                          {r.label}
                        </h3>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          {r.matches.map((m) => (
                            <MatchCard key={m.id} match={m} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </section>
                )}
              </>
            );
          })()}
        </>
      ) : hasGroups ? (
        /* Multi-group non-WC (e.g. MLS conferences) — standings only, fixtures in /fixtures tab */
        <>
          <div className="space-y-8">
            {[...groupMap.entries()]
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([group, teams]) => (
                <section key={group}>
                  {group && (
                    <h2 className="mb-3 font-display text-lg font-bold">{group}</h2>
                  )}
                  <LeagueTable teams={teams.sort((a, b) => a.rank - b.rank)} labels={dict.standings} showQualification={showQualification} />
                </section>
              ))}
          </div>
        </>
      ) : (
        /* Single flat table (EPL, La Liga, etc.) — standings only, fixtures in /fixtures tab */
        <section>
          {/* Khối bảng trước đây render trần, không h2 cũng không caption — máy đọc
              trang không biết cục dữ liệu này là cái gì. */}
          <h2 className="mb-3 font-display text-xl font-bold">
            {comp.season
              ? dict.standings.seasonNote.replace("{season}", comp.season)
              : dict.standings.titleFor.replace("{name}", compName)}
          </h2>
          <LeagueTable
            teams={sortedRows}
            labels={dict.standings}
            showQualification={showQualification}
            sanNha={coSan ? sanNha : undefined}
            sanKhach={coSan ? sanKhach : undefined}
            tabLabels={tabLabels}
          />
          {/* Mốc tươi mới: description hứa "cập nhật trực tiếp" mà trên trang không
              có dấu hiệu nào. Trang dựng lại mỗi giờ (revalidate = 3600). */}
          {banThang && <p className="mt-4 text-sm leading-relaxed text-ink">{banThang}</p>}
          <p className="mt-3 text-xs text-muted">
            {`Cập nhật ${capNhatVN()} (giờ Việt Nam)`}
          </p>
        </section>
      )}
      {/* 16/11: khối tip tự ẩn khi giải không có trang dự đoán — mở cho mọi giải (Cúp C1 trước đây không có link nào). */}
      <KhoiTipGiai bxh={slug} lang={lang} />
      <DuDoanVongToi bxh={slug} lang={lang} />
      {/* Peter 11/11: tin + bài trụ xuống cuối trang, BXH lên trước. */}
      <div className="mt-12">
      <CompetitionNews articles={tinCoThan} lang={lang} title={dict.news.title} />

      {trangTru.length > 0 && (
        <section className="mt-10 rounded-card border border-line bg-card p-5" aria-labelledby="trang-tru-giai">
          <h2 id="trang-tru-giai" className="font-display text-lg font-bold">
            {`Lịch thi đấu, giờ đá & xem ${compName} ở đâu`}
          </h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {trangTru.map((a) => (
              <li key={a.slug}>
                <Link
                  href={withLang(`/analysis/${a.slug}`, lang)}
                  prefetch={false}
                  className="text-ink transition-colors hover:text-brand hover:underline"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      </div>
    </div>
  );
}
