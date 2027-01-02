/**
 * Đính chính cho bài blog nằm trong DB mà thông tin đã cũ (lịch đổi, giải đã trao).
 * Trang bài hiện khung này ở đầu bài. Bài trong DB đã sửa xong thì xoá dòng tương ứng.
 */
export interface DinhChinh {
  chu: string;
  href: string;
  nhanLink: string;
  /** Có khi mô tả của bài cũng sai: thay mô tả (dòng Google hiện) và bỏ FAQ schema rút từ thân bài. */
  moTa?: string;
}

const LINK_ASIAN_CUP = { href: "/lich-thi-dau-asian-cup-2027", nhanLink: "Xem lịch Asian Cup 2027 mới" };
const LINK_TUYEN = { href: "/doi/vietnam", nhanLink: "Xem trang tuyển Việt Nam" };
const LINK_DU_DOAN = { href: "/du-doan", nhanLink: "Xem dự đoán bóng đá hôm nay" };

export const DINH_CHINH_BLOG: Record<string, DinhChinh> = {
  "viet-nam-thai-lan-doi-dau": {
    chu: "Cập nhật: hai đội đã gặp nhau ngày 29/9/2026 tại FIFA ASEAN Cup, Việt Nam thua 0-2. Tổng cộng 62 trận: 26 thắng, 13 hòa, 23 thua. Số 61 trận và chuỗi bất bại trong bài là số trước trận này.",
    moTa: "Việt Nam và Thái Lan đã gặp nhau 62 trận: 26 thắng, 13 hòa, 23 thua. Lần gặp gần nhất, Việt Nam thua 0-2 ngày 29/9/2026.",
    ...LINK_TUYEN,
  },
  "viet-nam-philippines-doi-dau": {
    chu: "Cập nhật: sau trận ngày 26/9/2026 tại FIFA ASEAN Cup, hai đội đã gặp nhau 20 trận, Việt Nam thắng 16, hòa 2, thua 2. Số 19 trận trong bài là số trước trận này.",
    moTa: "Việt Nam và Philippines đã gặp nhau 20 trận: Việt Nam thắng 16, hòa 2, thua 2. Hai trận thua đều ở AFF Cup.",
    ...LINK_TUYEN,
  },
  "viet-nam-pakistan-doi-dau": {
    chu: "Cập nhật: trận đầu tiên giữa hai đội đã đá ngày 2/10/2026 tại Jakarta, Việt Nam thắng 4-2. Bài này viết trước trận.",
    moTa: "Việt Nam gặp Pakistan lần đầu ngày 2/10/2026 tại Jakarta và thắng 4-2.",
    ...LINK_TUYEN,
  },
  "bxh-lich-thi-dau-v-league-2026-27": {
    chu: "Bài này cập nhật lần cuối ngày 17/10/2026. Bảng xếp hạng và lịch vòng 4, vòng 5 trong bài không còn là thông tin mới nhất.",
    moTa: "Bảng xếp hạng V-League 2026/27 và lịch vòng 4, vòng 5 tại thời điểm 17/10/2026.",
    ...LINK_DU_DOAN,
  },
  "xem-europa-league-2026-27-o-dau": {
    chu: "Bài này cập nhật lần cuối ngày 14/10/2026. Lượt đấu ngày 15/10 mà bài gọi là lượt kế tiếp đã qua.",
    ...LINK_DU_DOAN,
  },
  "cau-thu-dat-nhat-the-gioi-2026": {
    chu: "Bài này dùng số liệu đến đầu tháng 9/2026, chưa tính các thương vụ từ kỳ chuyển nhượng tháng 1/2027.",
    ...LINK_DU_DOAN,
  },
  "lich-thi-dau-bong-da-cuoi-tuan-10-13-10": {
    chu: "Đây là lịch cuối tuần 10-13/10/2026, các trận trong bài đã qua.",
    moTa: "Lịch 10 trận đáng xem cuối tuần 10-13/10/2026 (đã qua), giờ Việt Nam.",
    ...LINK_DU_DOAN,
  },
  "lich-thi-dau-bong-da-cuoi-tuan-31-10-2-11": {
    chu: "Đây là lịch cuối tuần 31/10 – 2/11/2026, các trận trong bài đã qua.",
    moTa: "Lịch 10 trận đáng xem cuối tuần 31/10 – 2/11/2026 (đã qua), giờ Việt Nam.",
    ...LINK_DU_DOAN,
  },
  "viet-nam-han-quoc-doi-dau": {
    chu: "Lịch đã đổi: ngày 3/11/2026, AFC dời Asian Cup 2027 sang 23/12/2027 – 21/1/2028 (chờ FIFA phê duyệt). Việt Nam gặp Hàn Quốc không còn đá ngày 15/1/2027 như trong bài, ngày mới chưa công bố.",
    moTa: "Việt Nam gặp Hàn Quốc 7 trận từ 1991: thắng 1, thua 6, hiệu số 2-23. Hai đội cùng bảng E Asian Cup 2027, giải đã dời sang 23/12/2027 – 21/1/2028.",
    ...LINK_ASIAN_CUP,
  },
  "viet-nam-malaysia-doi-dau": {
    chu: "Lịch đã đổi: ngày 3/11/2026, AFC dời Asian Cup 2027 sang 23/12/2027 – 21/1/2028 (chờ FIFA phê duyệt). Đoạn trong bài ghi giải đá từ tháng 1/2027 là thông tin cũ.",
    ...LINK_ASIAN_CUP,
  },
  "viet-nam-indonesia-doi-dau": {
    chu: "Cập nhật: FIFA ASEAN Cup 2026 đã kết thúc ngày 5/10/2026. Indonesia vô địch, Việt Nam thua Malaysia ở trận tranh hạng ba, nên hai đội không gặp nhau tại giải. Các đoạn trong bài nói về lần gặp kế tiếp ở giải này là thông tin cũ.",
    href: "/doi/vietnam",
    nhanLink: "Xem trang tuyển Việt Nam",
  },
  "jj-gabriel-la-ai": {
    chu: "Bài này viết ngày 22/9/2026. JJ Gabriel đã tròn 16 tuổi ngày 6/10/2026; chuyện hợp đồng và tương lai ở Man United có thể đã khác so với bài.",
    href: "/competitions/premier-league",
    nhanLink: "Xem lịch và bảng xếp hạng Ngoại hạng Anh",
  },
  "xem-asian-cup-2027-o-dau-tv360": {
    chu: "Lịch đã đổi: ngày 3/11/2026, AFC dời Asian Cup 2027 sang 23/12/2027 – 21/1/2028 (chờ FIFA phê duyệt). Ngày giờ trận đấu theo lịch tháng 1/2027 không còn áp dụng.",
    ...LINK_ASIAN_CUP,
  },
  "xem-v-league-2026-27-o-dau-fpt-play": {
    chu: "Lịch đã đổi vì Asian Cup 2027 dời: theo Báo Gia Lai (21/11/2026), VPF đã điều chỉnh lịch giai đoạn 2, V.League 1 kết thúc ngày 9/5/2027 thay vì 22/5/2027.",
    ...LINK_ASIAN_CUP,
  },
  "kyrgyzstan-manh-co-nao": {
    chu: "Bài này viết ngày 11/11/2026, trước trận Việt Nam gặp Kyrgyzstan tối 17/11. Các đoạn nói về trận đó và bảng xếp hạng FIFA ngày 18/11 như việc sắp tới là thông tin cũ. Asian Cup 2027 cũng đã dời sang 23/12/2027 – 21/1/2028.",
    ...LINK_ASIAN_CUP,
  },
  "xem-cup-c1-2026-27-o-dau-vtvcab": {
    chu: "Cập nhật 1/1/2027: lượt 1 đến 6 của league phase đã đá xong, còn lượt 7 và 8 trong tháng 1/2027. Đoạn trong bài ghi lượt tiếp theo là lượt 5 là thông tin cũ.",
    href: "/competitions/champions-league",
    nhanLink: "Xem lịch và bảng xếp hạng Cúp C1",
  },
  "qua-bong-vang-ai-nhieu-nhat": {
    chu: "Cập nhật: Quả bóng vàng 2026 đã trao ngày 26/10/2026 tại London. Harry Kane đoạt giải nam, Alexia Putellas đoạt giải nữ lần thứ ba. Các đoạn trong bài ghi “chưa có kết quả” là thông tin cũ.",
    href: "/du-doan",
    nhanLink: "Xem dự đoán bóng đá hôm nay",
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
};
