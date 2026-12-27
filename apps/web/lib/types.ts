/**
 * Public web types — mirror supabase/schema.sql.
 * Only published material ever reaches the web (RLS), so 'draft' is excluded.
 */

export type PickMarket = "ah" | "ou" | "1x2" | "btts" | "other";
export type PickStatus = "published" | "won" | "lost" | "push" | "void";
export type RawOutcome = "win" | "half_win" | "push" | "half_loss" | "loss" | "void";
export type PostType = "recap" | "preview" | "news" | "analysis" | "no-play" | "post-mortem" | "guide" | "blog";

/** Desk-authored analysis article kind (spec §2A). */
export type AnalysisKind = "preview" | "recap" | "roundup" | "analysis" | "news";

/** Desk-authored analysis article tier (spec §2A). */
export type AnalysisTier = "T1_covered" | "T2_marquee";

/** Desk-authored analysis article from analysis_articles table (spec §2A-C). */
export interface AnalysisArticle {
  id: string;
  slug: string;
  kind: AnalysisKind;
  tier: AnalysisTier;
  title: string;
  league: string;
  body: string;
  byline: string;
  author_type: "desk_ai";
  match_id: string | null;
  linked_pick_id: string | null;
  /** Slug/tên đội gắn bài (hub /doi + logo trên thẻ chia sẻ). DB đã có, có thể null ở bài cũ. */
  teams?: string[] | null;
  hero_image: string | null;
  /** Ảnh vuông tối giản (chỉ logo đội, không chữ) cho ô thumbnail nhỏ trong danh
   *  sách. Bỏ trống thì rơi về hero_image/banner. Banner nhét vào ô ~120px thì nhoè
   *  (Peter 16/8) nên list dùng ảnh này khi có. */
  thumb_image?: string | null;
  /** Mô tả cho Google, viết tay. Bỏ trống thì trang tự cắt 160 ký tự đầu body —
   *  cách đó hay đứt giữa từ ("…kéo dài tới rạng sá"), nên bài quan trọng thì viết tay. */
  meta_description?: string | null;
  /** Trận + tỷ số dự đoán của bài xem trước (hub /du-doan). Cột jsonb, migration
   *  add_analysis_du_doan.sql — chưa chạy trên CSDL thì luôn undefined. */
  du_doan?: DuDoan | null;
  published_at: string;
  /** Row-update timestamp — used as the OG-card cache-bust token. */
  updated_at?: string;
  status: "draft" | "published";
}

/** Bài trong danh sách: không có thân bài (~7 KB/bài), chỗ nào cần trích đoạn thì dùng AnalysisArticle. */
export type AnalysisListItem = Omit<AnalysisArticle, "body">;

/** Cột `analysis_articles.du_doan`. Tên đội ghi ĐỦ như nguồn tỷ số
 *  ("Manchester United", không "Man Utd") để ghép được với bảng fixtures. */
export interface DuDoan {
  home: string;
  away: string;
  kickoff_utc: string;
  /** Tỷ số dự đoán. Bỏ trống = bài có lên hub nhưng không vào bảng chấm. */
  home_goals?: number | null;
  away_goals?: number | null;
}

/** Tiered Picks firewall (§12): Curator (real human) vs Scout (fictional AI persona).
 *  Optional — legacy/mock rows predate Scout and default to "curator" at call sites. */
export type Author = "curator" | "scout";

/** Pre-registered confidence (§12 T1): set at publish, immutable, no numeric probability.
 *  Values mirror apps/worker parse-pick.ts (lowercase in DB). */
export type Confidence = "low" | "medium" | "high";

export interface Pick {
  id: string;
  fixture_id: number;
  league: string;
  kickoff_utc: string;
  home_team: string;
  away_team: string;
  market: PickMarket;
  selection: string;
  line: number | null;
  odds_publish: number;
  odds_close: number | null;
  stake_units: number;
  thesis: string;
  status: PickStatus;
  published_at: string | null;
  home_score: number | null;
  away_score: number | null;
  raw_outcome: RawOutcome | null;
  units_pl: number | null;
  settled_at: string | null;
  /** Score at publish time for in-play picks — AH settles on final − publish. */
  publish_score_home: number | null;
  publish_score_away: number | null;
  /** odds-api participant ids for team logos (13/6). Null for older/manual picks. */
  home_id: number | null;
  away_id: number | null;
  /** Source domains informing the thesis (1/7). Null for older picks. */
  sources: string[] | null;
  /** Tiered Picks firewall (§12): who this pick belongs to. Optional — defaults to "curator". */
  author?: Author;
  /** Pre-registered confidence (§12 T1). Null for picks published before the field existed. */
  confidence?: Confidence | null;
}

/** `Pick` ở file này là interface của bảng picks nên không dùng được utility Pick của TS. */
type Cols<T, K extends keyof T> = { [P in K]: T[P] };

/** Cột của `picks` mà các trang danh sách đã chốt đọc tới (stats, archive, daily-board, sitemap).
 *  Cố ý bỏ fixture_id, line, published_at, raw_outcome, publish_score_*, home_id, away_id,
 *  sources, confidence để bớt egress Supabase. */
export type SettledPick = Cols<
  Pick,
  | "id" | "league" | "kickoff_utc" | "home_team" | "away_team" | "market" | "selection"
  | "odds_publish" | "odds_close" | "stake_units" | "thesis" | "status"
  | "home_score" | "away_score" | "units_pl" | "settled_at" | "author"
>;

/** Bài trong danh sách (news/blog/guides/recap): không kéo `body_md` trừ khi trang cần
 *  làm tóm tắt — chỉ có khi `meta_description` rỗng. */
export type PostListItem = Cols<
  Post,
  "id" | "type" | "slug" | "lang" | "title" | "published_at" | "meta_description"
> & { body_md?: string };

export interface Post {
  id: string;
  type: PostType;
  slug: string;
  lang: Lang4;
  title: string;
  body_md: string;
  pick_ids: string[];
  status: "published";
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  target_keyword: string | null;
  source_refs: Record<string, unknown> | null;
  /** Tiered Picks firewall (§12): who this article belongs to. Optional — defaults to "curator". */
  author?: Author;
}

/** Admin-only post type with draft/stale fields for AI regen workflow (Phase 2). */
export interface AdminPost {
  id: string;
  type: PostType;
  slug: string;
  lang: Lang4;
  title: string;
  body_md: string;
  body_md_draft: string | null;
  stale: boolean;
  pick_ids: string[];
  status: "published" | "draft";
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  target_keyword: string | null;
  source_refs: Record<string, unknown> | null;
}

export interface PostSibling {
  id: string;
  lang: Lang4;
  stale: boolean;
  has_draft: boolean;
}

/** Watching teaser: the Curator is watching a match before committing a pick. */
export type WatchingStatus = "active" | "picked" | "expired";

export type Lang4 = "en" | "vi" | "th" | "es";

export interface BuzzSnapshot {
  timestamp: string;
  sentiment_pct: number;
  lean_label: Record<Lang4, string>;
  themes: Record<Lang4, string[]>;
  confidence: string;
  sources?: string[];
}

export interface WatchingRow {
  id: string;
  home_team: string;
  away_team: string;
  league: string;
  kickoff_utc: string;
  note: string | null;
  note_translations: Record<Lang4, string> | null;
  status: WatchingStatus;
  created_at: string;
  pick_id: string | null;
  buzz_history: BuzzSnapshot[];
  /** Tiered Picks firewall (§12): who this watching entry belongs to. Optional — defaults to "curator". */
  author?: Author;
  /** Public closing line when a thread resolves without a pick (web-only, no TG push). */
  close_note: string | null;
  /** Watch-lite: presence-only card — minimal render, no full preview, no pick intent. */
  presence?: boolean;
}

/** Trận đã xem rồi bỏ qua: trang chỉ in lý do, không vẽ buzz nên không kéo `buzz_history`. */
export type NoPlayRow = Omit<WatchingRow, "buzz_history">;

/** Crowd poll (decision #5, 11/6): per-pick Follow / Fade / Skip tallies. */
export type VoteKind = "follow" | "fade" | "skip";
export type VoteCounts = Record<VoteKind, number>;

/** Aggregated match hub — all content about a single match. */
export interface MatchData {
  homeTeam: string;
  awayTeam: string;
  league: string;
  kickoffUtc: string;
  fixtureId: number;
  watching: WatchingRow | null;
  picks: Pick[];
  posts: PostListItem[];
}

/** Mirrors the `track_record` view. Display rule (decision #2): half-win counts
 *  as WON / half-loss as LOST in W-L-P, while units_pl keeps the real AH math. */
export interface TrackRecord {
  wins: number;
  losses: number;
  pushes: number;
  units_pl: number;
  settled: number;
}
