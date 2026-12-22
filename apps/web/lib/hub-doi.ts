// Một chỗ đếm bài của hub /doi/{slug}, dùng chung cho robots của trang và sitemap.
// Hai nơi đếm riêng từng làm /doi/vietnam index,follow mà rớt khỏi sitemap (đo 15/12).

import { SO_BAI_TUYEN_VIET_NAM } from "@/components/bai-tuyen-viet-nam";
import { getAnalysisByTeam } from "@/lib/analysis-articles";
import type { Lang } from "@/lib/i18n";
import { getHeadline, getNewsByTeam } from "@/lib/news";
import { baiDungDoi, type TeamHub } from "@/lib/teams";

/** Đủ bài mới cho Google index — dưới ngưỡng thì noindex để tránh "trang mỏng" dìm
 *  cả site (Jane 21/8). Tự bật index khi 1 đội tích đủ bài, không cần sửa tay. */
const MIN_INDEX = 12;

export async function demBaiHub(team: TeamHub, lang: Lang): Promise<{ du: boolean; moiNhat?: string }> {
  // Lấy 40 như trang để đếm đúng số bài còn lại sau khi lọc nhãn gắn nhầm của hub đội tuyển.
  const [news, analysis] = await Promise.all([getNewsByTeam(team.slug, 40), getAnalysisByTeam(team.slug, 40)]);
  const tin = news.filter((n) => baiDungDoi(team, getHeadline(n, lang)));
  const bai = analysis.filter((a) => baiDungDoi(team, a.title));
  const soBaiCoDinh = team.slug === "vietnam" ? SO_BAI_TUYEN_VIET_NAM : 0;
  const moiNhat = [...tin.map((n) => n.published_at), ...bai.map((a) => a.updated_at ?? a.published_at)]
    .filter((d): d is string => Boolean(d))
    .sort()
    .pop();
  return { du: tin.length + bai.length + soBaiCoDinh >= MIN_INDEX, moiNhat };
}
