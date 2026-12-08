import { SITE_URL } from "@/lib/brand";
import { NHOM_SITEMAP } from "@/lib/chi-muc";
import { tranDuDoanSitemap } from "@/lib/sitemap-du-doan";

/**
 * MỤC LỤC sitemap (12/11/2026), khách gọi bằng /sitemap.xml (rewrite trong next.config).
 * app/sitemap.ts dùng generateSitemaps nên Next chỉ phát /sitemap/{id}.xml, KHÔNG tự
 * sinh mục lục. Không đặt tệp này ở app/sitemap.xml/route.ts được: Turbopack báo
 * "Conflicting route and metadata at /sitemap.xml" và build Vercel hỏng.
 * Không khai lastmod: không có ngày thật.
 * 15/11: rút news.xml khỏi mục lục — nhóm này cố ý rỗng (luật 14/11, tin mới đã ở /news-sitemap.xml) mà
 * urlset rỗng thì Search Console báo lỗi. Tệp /sitemap/news.xml vẫn sống để URL đã nộp không thành 404.
 */

export const revalidate = 3600;

export async function GET(): Promise<Response> {
  // 8/12: nhóm du-doan rỗng (trang tuần không index từ 7/12) → GSC báo lỗi; chỉ liệt kê khi có URL.
  const coTran = (await tranDuDoanSitemap().catch(() => [])).length > 0;
  const nhom = NHOM_SITEMAP.filter((id) => id !== "news" && (id !== "du-doan" || coTran));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${nhom.map((id) => `  <sitemap><loc>${SITE_URL}/sitemap/${id}.xml</loc></sitemap>`).join("\n")}
</sitemapindex>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
