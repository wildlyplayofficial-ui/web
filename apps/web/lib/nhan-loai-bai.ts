/** Nhãn tiếng Việt của loại bài Desk — mục lục, thẻ trang chủ và trang bài dùng chung. */
const NHAN_LOAI_BAI: Record<string, string> = {
  preview: "Trước trận",
  recap: "Sau trận",
  roundup: "Tổng hợp",
  analysis: "Phân tích",
  news: "Tin",
};

export function nhanLoaiBai(kind: string): string {
  return NHAN_LOAI_BAI[kind] ?? "Bài viết";
}
