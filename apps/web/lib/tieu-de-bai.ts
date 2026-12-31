/**
 * Tiêu đề bài lấy từ DB, dọn lúc hiển thị:
 * - đuôi "(Cập nhật <năm cũ>)" trông như bài bỏ hoang khi đã sang năm mới → bỏ,
 *   không đổi thành năm nay vì nội dung chưa được cập nhật;
 * - đuôi "| Banh Bóng" bị lặp với "| banhbong.net" của layout → bỏ.
 * Năm tính theo giờ Việt Nam.
 */
export function tieuDeBai(tieuDe: string, bayGio: Date = new Date()): string {
  const namNay = Number(
    new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(bayGio),
  );
  return tieuDe
    .replace(/\s*\|\s*Banh Bóng\s*$/i, "")
    .replace(/\s*\(cập nhật (\d{4})\)\s*$/i, (duoi, nam: string) => (Number(nam) < namNay ? "" : duoi));
}
