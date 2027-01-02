/**
 * Chọn bài cho khối "Bài liên quan" cuối trang blog (28/12).
 * Đo 28/12: nhiều bài blog chỉ có 1–3 trang nội bộ dẫn tới, chủ yếu là /blog và trang chủ.
 *
 * - 2 bài kế tiếp theo vòng tên slug: bài nào còn trong danh sách cũng có ít nhất 2 bài khác dẫn tới.
 * - Phần còn lại: bài trùng nhiều từ chủ đề trong slug nhất.
 */
const TU_CHUNG = new Set(["ai", "bao", "bong", "cac", "cua", "da", "dau", "gi", "la", "nao", "nhat", "nhieu", "nhung", "o", "qua", "va", "xem"]);
const SO_BAI_VONG = 2;

const tuChuDe = (slug: string): string[] => slug.split("-").filter((t) => !TU_CHUNG.has(t) && !/^\d+$/.test(t));

export function chonBaiLienQuan<T extends { slug: string }>(ds: readonly T[], slug: string, toiDa = 5): T[] {
  const khac = ds.filter((p) => p.slug !== slug).sort((a, b) => a.slug.localeCompare(b.slug));
  const viTri = khac.findIndex((p) => p.slug.localeCompare(slug) > 0);
  const batDau = viTri < 0 ? 0 : viTri;
  const vong = [...khac.slice(batDau), ...khac.slice(0, batDau)].slice(0, SO_BAI_VONG);

  const tu = new Set(tuChuDe(slug));
  const diem = (p: T) => tuChuDe(p.slug).filter((t) => tu.has(t)).length;
  const gan = khac
    .filter((p) => !vong.includes(p) && diem(p) > 0)
    .sort((a, b) => diem(b) - diem(a))
    .slice(0, toiDa - vong.length);

  return [...gan, ...vong].slice(0, toiDa);
}
