/**
 * Đính chính cho bài blog nằm trong DB mà thông tin đã cũ (lịch đổi, giải đã trao).
 * Trang bài hiện khung này ở đầu bài. Bài trong DB đã sửa xong thì xoá dòng tương ứng.
 */
export interface DinhChinh {
  chu: string;
  href: string;
  nhanLink: string;
}

const LINK_ASIAN_CUP = { href: "/lich-thi-dau-asian-cup-2027", nhanLink: "Xem lịch Asian Cup 2027 mới" };

export const DINH_CHINH_BLOG: Record<string, DinhChinh> = {
  "xem-asian-cup-2027-o-dau-tv360": {
    chu: "Lịch đã đổi: ngày 3/11/2026, AFC dời Asian Cup 2027 sang 23/12/2027 – 21/1/2028 (chờ FIFA phê duyệt). Ngày giờ trận đấu theo lịch tháng 1/2027 không còn áp dụng.",
    ...LINK_ASIAN_CUP,
  },
  "xem-v-league-2026-27-o-dau-fpt-play": {
    chu: "Lịch đã đổi vì Asian Cup 2027 dời: theo Báo Gia Lai (21/11/2026), VPF đã điều chỉnh lịch giai đoạn 2, V.League 1 kết thúc ngày 9/5/2027 thay vì 22/5/2027.",
    ...LINK_ASIAN_CUP,
  },
  "qua-bong-vang-ai-nhieu-nhat": {
    chu: "Cập nhật: Quả bóng vàng 2026 đã trao ngày 26/10/2026 tại London. Harry Kane đoạt giải nam, Alexia Putellas đoạt giải nữ lần thứ ba. Các đoạn trong bài ghi “chưa có kết quả” là thông tin cũ.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
};
