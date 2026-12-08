import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brand";
import { SO_NGAY_TRAN_SITEMAP, tranDuocIndex } from "@/lib/chi-muc";
import { taiDuDoan } from "@/lib/du-doan-tai";
import { capNhatDuDoan } from "@/lib/du-doan-cap-nhat";
import { lechNgay } from "@/lib/du-doan-loc";
import { ngayVN } from "@/lib/du-doan-hang";

/** Trận được mời index trong SO_NGAY_TRAN_SITEMAP ngày tới (giờ VN, tính cả hôm nay).
 *  Trận đã qua hoặc còn xa vẫn sống theo robots ở trang trận, chỉ thôi mời (Peter chốt 14/11).
 *  Từ 7/12 trang `tuan-…` không index nên nhóm này có thể RỖNG — urlset rỗng làm Search
 *  Console báo lỗi (8/12), nên mục lục /sitemap.xml bỏ nhóm khi rỗng (xem sitemap-index.xml/route.ts). */
export async function tranDuDoanSitemap(): Promise<MetadataRoute.Sitemap> {
  const { hang } = await taiDuDoan().catch(() => ({ hang: [] }));
  const homNay = ngayVN(Date.now());
  const hanCuoi = lechNgay(homNay, SO_NGAY_TRAN_SITEMAP);
  const lmHub = capNhatDuDoan(hang, Date.now());
  const now = Date.now();
  return hang
    .filter((h) => tranDuocIndex(h) && h.ngay >= homNay && h.ngay <= hanCuoi)
    .map((h) => {
      const xong = Date.parse(h.kickoffUtc) + 2 * 3_600_000;
      // Mốc 00:00 giờ VN hôm nay (cùng dateModified của hub /du-doan) cho trận chưa đá; lastmod không bao giờ ở tương lai.
      const lm = h.sapDa && lmHub ? new Date(lmHub) : new Date(Number.isFinite(xong) && xong <= now ? xong : now);
      return { url: `${SITE_URL}/du-doan/${h.slug}`, lastModified: lm, changeFrequency: "daily" as const, priority: 0.6 };
    });
}
