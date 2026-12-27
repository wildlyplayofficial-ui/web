import { unstable_cache } from "next/cache";
import { getSupabase } from "./supabase";
import { demChu } from "./chi-muc";
import { ganChuyenGia } from "./chuyen-gia";
import { chuanHoaAnh } from "./anh-qua-cong";
import type { Lang } from "./i18n";

/** Canonical news type list — single source of truth (worker/generator must use these values). */
export const NEWS_TYPES = ["preview", "result", "standings", "transfer", "general"] as const;
export type NewsType = (typeof NEWS_TYPES)[number];

export interface NewsItem {
  id: string;
  slug: string;
  type: NewsType;
  headline_en: string;
  headline_vi: string | null;
  headline_th: string | null;
  headline_es: string | null;
  body_en: string | null;
  body_vi: string | null;
  /** Chỉ có ở trang một bài (getNewsItemBySlug); danh sách không kéo hai bản này. */
  body_th?: string | null;
  body_es?: string | null;
  competition_id: string | null;
  match_id: string | null;
  pick_id: string | null;
  source: string | null;
  byline: string;
  hero_card_url: string | null;
  /** CÓ THỂ NULL trong kho — bản ghi đăng bằng script dễ quên trường này.
   *  Khai `string` là kiểu nói dối, và đó đúng là lý do TypeScript không bắt được
   *  cú sập /news ngày 2/9/2026. */
  published_at: string | null;
  status: string;
  /** true = vẫn hiện cho người đọc nhưng ẩn khỏi Google. Dùng cho bản tin đã bị
   *  bài mới hơn thay thế (vd 3 bài cùng vụ Barcola tranh nhau một từ khoá). */
  noindex: boolean;
  created_at: string;
  /** Slug các đội bài này nhắc tới, khớp TEAM_HUBS. Dùng để dẫn về hub /doi/<clb>. */
  teams: string[] | null;
}

/** Tin trong hub đội: chỉ hiện tựa, ảnh, ngày nên không kéo thân bài. */
export type NewsHubItem = Omit<NewsItem, "body_en" | "body_vi" | "body_th" | "body_es">;

const NEWS_HUB_COLS =
  "id,slug,type,headline_en,headline_vi,headline_th,headline_es,competition_id,match_id,pick_id,source,byline,hero_card_url,published_at,status,noindex,created_at,teams";

export function getHeadline(item: NewsHubItem, lang: Lang): string {
  const key = `headline_${lang}` as keyof NewsHubItem;
  return (item[key] as string) || item.headline_en;
}

export function getBody(item: NewsItem, lang: Lang): string | null {
  const key = `body_${lang}` as keyof NewsItem;
  return (item[key] as string | null) || item.body_en;
}

async function getNewsItemsImpl(
  competitionId?: string,
  limit = 30,
): Promise<NewsItem[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  let query = supabase
    .from("news_items")
    .select(`${NEWS_HUB_COLS},body_vi,body_en`)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (competitionId) {
    query = query.eq("competition_id", competitionId);
  }

  const { data, error } = await query;
  if (error) throw new Error(`getNewsItems: ${error.message}`);
  return ((data ?? []) as NewsItem[]).map((a) => chuanHoaAnh(ganChuyenGia(a)));
}

export const getNewsItems = unstable_cache(
  getNewsItemsImpl,
  ["news-items"],
  { revalidate: 3600, tags: ["news"] },
);

/** Every published news_item slug + date + headline — for the sitemap. No limit:
 *  getNewsItems caps at 30, so it can't be reused or older articles fall out.
 *  Includes the real headline (title) so the Google News sitemap doesn't fall
 *  back to the raw slug ("romero roi tottenham..." with no diacritics). */
async function getAllNewsItemSlugsImpl(): Promise<{ slug: string; updated: string; title: string; soChu: number }[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("news_items")
    // body: để đếm chữ — tin mỏng (< NEWS_TOI_THIEU_CHU) không nộp sitemap (12/11).
    .select("slug, published_at, headline_vi, headline_en, body_vi, body_en")
    .eq("status", "published")
    // Bài đã bị bài mới hơn thay thế thì bỏ khỏi sitemap — đừng mời Google vào
    // đọc ba trang cùng tranh một từ khoá. Trang vẫn sống cho người đọc.
    .eq("noindex", false)
    .order("published_at", { ascending: false });
  if (error) throw new Error(`getAllNewsItemSlugs: ${error.message}`);
  return (data ?? []).map((r) => ({
    slug: r.slug as string,
    updated: (r.published_at as string) ?? "",
    // Tiêu đề tiếng Việt trước — news-sitemap khai news:language=vi nên đưa
    // tiêu đề tiếng Anh vào là tự mâu thuẫn. Rơi về en rồi slug nếu thiếu.
    title: (r.headline_vi as string) || (r.headline_en as string) || (r.slug as string),
    soChu: demChu((r.body_vi as string | null) || (r.body_en as string | null)),
  }));
}

export const getAllNewsItemSlugs = unstable_cache(
  getAllNewsItemSlugsImpl,
  // Đổi khoá khi thêm `soChu`: khoá cũ trả bản đệm thiếu trường này tới khi hết hạn.
  ["news-item-slugs-v2"],
  { revalidate: 3600, tags: ["news"] },
);

async function getNewsItemBySlugImpl(slug: string): Promise<NewsItem | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("news_items")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error && error.code !== "PGRST116") {
    throw new Error(`getNewsItemBySlug: ${error.message}`);
  }
  return data ? chuanHoaAnh(ganChuyenGia(data as NewsItem)) : null;
}

export const getNewsItemBySlug = unstable_cache(
  getNewsItemBySlugImpl,
  ["news-item-by-slug"],
  { revalidate: 3600, tags: ["news"] },
);

/** Fetch kickoff_utc by livescore match id. Tries fixtures first (available from ingest,
 *  covers T-24h previews before match_live_state populates), then match_live_state. */
async function getKickoffByMatchIdImpl(matchId: string): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data: fx } = await supabase
    .from("fixtures")
    .select("kickoff_utc")
    .eq("livescore_match_id", matchId)
    .single();
  if ((fx as { kickoff_utc: string } | null)?.kickoff_utc) return fx!.kickoff_utc;
  const { data: mls } = await supabase
    .from("match_live_state")
    .select("kickoff_utc")
    .eq("id", matchId)
    .single();
  return (mls as { kickoff_utc: string } | null)?.kickoff_utc ?? null;
}

export const getKickoffByMatchId = unstable_cache(
  getKickoffByMatchIdImpl,
  ["kickoff-by-match-id"],
  { revalidate: 3600 },
);

/** Bài TIN gắn nhãn 1 đội (hub /doi). Cột `teams` chưa tồn tại (trước migration) → trả rỗng. */
async function getNewsByTeamImpl(team: string, limit = 40): Promise<NewsHubItem[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("news_items")
    .select(NEWS_HUB_COLS)
    .contains("teams", [team])
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (error) {
    if (error.code === "42703" || error.message.includes("column")) return [];
    throw new Error(`getNewsByTeam: ${error.message}`);
  }
  return ((data ?? []) as NewsHubItem[]).map((a) => chuanHoaAnh(ganChuyenGia(a)));
}

export const getNewsByTeam = unstable_cache(getNewsByTeamImpl, ["news-by-team"], {
  revalidate: 3600,
  tags: ["news"],
});
