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
  "xem-la-liga-2026-27-o-dau-sctv": {
    chu: "Cập nhật 29/12/2026: El Clásico lượt đi đã đá ngày 25/10/2026, Real Madrid thắng Barcelona 2-1 tại Camp Nou. Trận lượt về còn ở phía trước, dự kiến ngày 9/5/2027 tại Bernabéu.",
    href: "/competitions/la-liga",
    nhanLink: "Xem bảng xếp hạng La Liga",
  },
  "xem-mls-2026-o-dau-viet-nam": {
    chu: "Cập nhật: mùa MLS 2026 đã kết thúc. Vancouver Whitecaps đoạt MLS Cup sau khi thắng New England Revolution 1-0 ở chung kết ngày 18/12/2026 (giờ Bắc Mỹ). Theo lịch MLS công bố, mùa ngắn 2027 đá vòng bảng từ 19/2 đến 8/5/2027.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "lich-thi-dau-psg-2026-27-gio-viet-nam": {
    chu: "Cập nhật 26/12/2026: bài này viết trước mùa giải, ngày đá trong lịch là ngày dự kiến và có thể đã đổi. Sau vòng 14, PSG dẫn đầu Ligue 1 với 35 điểm, hơn Marseille 9 điểm.",
    href: "/competitions/ligue-1",
    nhanLink: "Xem bảng xếp hạng Ligue 1",
  },
  "vua-pha-luoi-ngoai-hang-anh-qua-tung-mua": {
    chu: "Cập nhật 28/12/2026: mùa 2026/27, Erling Haaland đang dẫn đầu với 16 bàn, tiếp theo là Nicolas Jackson (Aston Villa) 10 bàn và Dominic Calvert-Lewin (Leeds) 9 bàn, theo số của Fantasy Premier League. Phần mùa này trong bài là số ngày 25/10.",
    href: "/competitions/premier-league",
    nhanLink: "Xem bảng xếp hạng Ngoại hạng Anh",
  },
  "xem-liga-mx-2026-o-dau-viet-nam": {
    chu: "Cập nhật: Apertura 2026 đã kết thúc. Cruz Azul vô địch sau khi hòa Chivas với tổng tỷ số 3-3 ở chung kết và thắng luân lưu 5-4 (lượt về ngày 13/12/2026, giờ Mexico). Bảng xếp hạng sau 3 vòng trong bài là số ngày 9/8.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "bxh-lich-thi-dau-v-league-2026-27": {
    chu: "Cập nhật 28/12/2026: lượt đi đã xong. Công an Hà Nội và Thép Xanh Nam Định cùng 30 điểm sau 13 trận, Ninh Bình 25 điểm, Hà Nội 24 điểm. Vòng 14 bắt đầu từ ngày 8/1/2027. Bảng xếp hạng và lịch trong bài là số ngày 17/10.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "xem-serie-a-2026-27-o-dau-viet-nam": {
    chu: "Cập nhật 29/12/2026: Lazio dẫn đầu Serie A với 42 điểm sau 16 trận, Inter 37 điểm, Milan 35 điểm. Đoạn ghi giải mới đá ba vòng là số ngày 9/9.",
    href: "/competitions/serie-a",
    nhanLink: "Xem bảng xếp hạng Serie A",
  },
  "xem-bundesliga-2026-27-o-dau-tv360": {
    chu: "Cập nhật 29/12/2026: sau 14 trận, Bayer Leverkusen dẫn đầu Bundesliga với 31 điểm, Freiburg và Borussia Dortmund cùng 30 điểm.",
    href: "/competitions/bundesliga",
    nhanLink: "Xem bảng xếp hạng Bundesliga",
  },
  "xem-ligue-1-2026-27-o-dau-viet-nam": {
    chu: "Cập nhật 29/12/2026: sau 14 trận, PSG dẫn đầu Ligue 1 với 35 điểm, Marseille 26 điểm, Paris FC 24 điểm.",
    href: "/competitions/ligue-1",
    nhanLink: "Xem bảng xếp hạng Ligue 1",
  },
  "xem-ngoai-hang-anh-2026-27-o-dau-fpt-play-thay-k-plus": {
    chu: "Cập nhật 29/12/2026: sau 17 trận, Arsenal dẫn đầu Ngoại hạng Anh với 38 điểm, Manchester City 34 điểm, Brighton 33 điểm.",
    href: "/competitions/premier-league",
    nhanLink: "Xem bảng xếp hạng Ngoại hạng Anh",
  },
  "viet-nam-philippines-doi-dau": {
    chu: "Cập nhật: trận ngày 26/9/2026 đã đá, Việt Nam thắng Philippines 1-0 ở FIFA ASEAN Cup, Đình Bắc ghi bàn.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "viet-nam-pakistan-doi-dau": {
    chu: "Cập nhật: trận ngày 2/10/2026 đã đá, Việt Nam thắng ngược Pakistan 4-2 ở FIFA ASEAN Cup.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "viet-nam-indonesia-doi-dau": {
    chu: "Cập nhật: FIFA ASEAN Cup 2026 đã kết thúc. Indonesia vô địch sau khi hòa Thái Lan 2-2 ở chung kết và thắng luân lưu 4-2. Việt Nam xếp thứ tư.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "thanh-tich-cao-nhat-cua-tuyen-viet-nam": {
    chu: "Cập nhật: trên bảng xếp hạng FIFA tháng 10/2026, Việt Nam đứng hạng 99 thế giới với 1.231,29 điểm. Con số “khoảng 98” trong bài là ước tính trước ngày công bố.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "kyrgyzstan-manh-co-nao": {
    chu: "Cập nhật: trận ngày 17/11/2026 đã đá, Việt Nam thua Kyrgyzstan 1-2. Đình Bắc mở tỷ số, Kyrgyzstan ghi hai bàn cuối trận.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
  },
  "jj-gabriel-la-ai": {
    chu: "Cập nhật: JJ Gabriel đã tròn 16 tuổi ngày 6/10/2026. Các đoạn trong bài ghi 15 tuổi là số tại thời điểm viết.",
    href: "/competitions/premier-league",
    nhanLink: "Xem bảng xếp hạng Ngoại hạng Anh",
  },
};
