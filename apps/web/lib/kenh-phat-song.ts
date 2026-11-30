/** Kênh phát sóng theo giải, cho khối "Xem trận này ở đâu" trên trang /match.
 *
 *  VÌ SAO CÓ FILE NÀY: đo 9/9/2026, 0/187 trang /match nêu được kênh phát sóng — trong khi
 *  đó đúng là cột mà đối thủ hơn mình (đo 30/8), và là câu người Việt gõ khi tra một trận
 *  ("MU Arsenal xem kênh nào", "trực tiếp ở đâu").
 *
 *  Số liệu KHÔNG BỊA: mỗi dòng kèm nguồn đã mở ra đọc (kiểm lại 30/11/2026). Bản đầu
 *  (9/9) chỉ lấy từ bài của chính mình nên Serie A ghi sai đơn vị phát. Đổi kênh thì đổi
 *  nguồn và KIEM_NGAY cùng lúc.
 */

export const KIEM_NGAY = "30/11/2026";

export interface KenhGiai {
  /** Tên giải hiển thị trong bảng kênh. */
  giai: string;
  /** Tên kênh hiển thị cho người đọc. */
  kenh: string;
  /** Nói thêm khi mỗi đơn vị phát một phần khác nhau. */
  ghiChu?: string;
  /** Nguồn đỡ cho tên kênh. */
  nguon: { ten: string; url: string };
  /** Bài hướng dẫn xem giải đó (đã đăng, nằm trong /analysis); null khi bài cũ đang ghi khác nguồn. */
  bai: string | null;
  /** Chữ hiển thị cho đường dẫn. */
  tenBai: string;
  /** Chữ NGẮN cho nút link — dài quá thì rớt hàng, mũi tên dính chữ, nhìn luộm thuộm
   *  (soi tận mắt 9/9 ở cỡ điện thoại 430px). */
  linkChu: string;
}

const TUOI_TRE = {
  ten: "Tuổi Trẻ, 21/8/2026",
  url: "https://tuoitre.vn/mua-giai-moi-2026-2027-khan-gian-viet-nam-xem-bong-da-chau-au-tren-nhung-kenh-nao-100260821101208229.htm",
};
const MYTV = {
  ten: "MyTV, 8/9/2026",
  url: "https://mytv.com.vn/tin-tuc/tin-khuyen-mai/mytv-tung-deal-trung-thu-giam-50-goi-cuoc-da-nha-mang-12098.html",
};

/** Khoá là MÃ GIẢI, thứ tự này cũng là thứ tự dòng trong bảng kênh. */
const THEO_MA: Readonly<Record<string, KenhGiai>> = {
  "epl-2026": { giai: "Ngoại hạng Anh", kenh: "FPT Play", nguon: TUOI_TRE, bai: "xem-ngoai-hang-anh-2026-27-o-dau-fpt-play-thay-k-plus", tenBai: "xem Ngoại hạng Anh 2026/27 ở đâu", linkChu: "Cách xem Ngoại hạng Anh 2026/27" },
  "laliga-2026": { giai: "La Liga", kenh: "SCTV, VTVcab", nguon: TUOI_TRE, bai: "xem-la-liga-2026-27-o-dau-sctv", tenBai: "xem La Liga 2026/27 ở đâu", linkChu: "Cách xem La Liga 2026/27" },
  "seriea-2026": { giai: "Serie A", kenh: "MyTV", nguon: MYTV, bai: null, tenBai: "xem Serie A 2026/27 ở đâu", linkChu: "Cách xem Serie A 2026/27" },
  "bundesliga-2026": { giai: "Bundesliga", kenh: "TV360", nguon: TUOI_TRE, bai: "xem-bundesliga-2026-27-o-dau-tv360", tenBai: "xem Bundesliga 2026/27 ở đâu", linkChu: "Cách xem Bundesliga 2026/27" },
  "ligue1-2026": { giai: "Ligue 1", kenh: "VTVcab", nguon: TUOI_TRE, bai: "xem-ligue-1-2026-27-o-dau-viet-nam", tenBai: "xem Ligue 1 2026/27 ở đâu", linkChu: "Cách xem Ligue 1 2026/27" },
  "ucl-2026": { giai: "Cúp C1", kenh: "TV360, VTVcab", ghiChu: "TV360 phát đầy đủ, VTVcab phát một số trận", nguon: TUOI_TRE, bai: "xem-cup-c1-2026-27-o-dau-vtvcab", tenBai: "xem Cúp C1 2026/27 ở đâu", linkChu: "Cách xem Cúp C1 2026/27" },
};

/** Chỉ hiện ở bảng, chưa nối vào trang trận. */
const V_LEAGUE = {
  giai: "V-League",
  kenh: "FPT Play",
  ghiChu: "Một số trận có thêm trên VTV6 và HTV Thể thao",
  nguon: {
    ten: "VTC News, 27/11/2026",
    url: "https://vtcnews.vn/day-du-lich-thi-dau-v-league-2026-2027-vong-9-moi-nhat-ar1053961.html",
  },
};

export const BANG_KENH: ReadonlyArray<Pick<KenhGiai, "giai" | "kenh" | "ghiChu" | "nguon">> = [
  ...Object.values(THEO_MA),
  V_LEAGUE,
];

/** Khớp theo TIỀN TỐ tên giải. `MatchData.league` là chuỗi hiển thị dạng
 *  "Premier League 2026-27" nên phải bỏ phần mùa giải khi so. */
const THEO_TIEN_TO: ReadonlyArray<readonly [string, string]> = [
  ["Premier League", "epl-2026"],
  ["La Liga", "laliga-2026"],
  ["Serie A", "seriea-2026"],
  ["Bundesliga", "bundesliga-2026"],
  ["Ligue 1", "ligue1-2026"],
  ["Champions League", "ucl-2026"],
];

/** Tra kênh: ưu tiên MÃ GIẢI, không có mới lùi về tên giải hiển thị. */
export function kenhTheoMaHoacTen(maGiai: string | null | undefined, league: string | null | undefined): KenhGiai | null {
  if (maGiai && THEO_MA[maGiai]) return THEO_MA[maGiai];
  return kenhTheoGiai(league);
}

/** Tra kênh theo tên giải. Không biết thì trả null — KHÔNG đoán bừa một kênh nào đó,
 *  thà không hiện còn hơn hiện sai. */
export function kenhTheoGiai(league: string | null | undefined): KenhGiai | null {
  if (!league) return null;
  const ten = league.trim();
  for (const [tienTo, ma] of THEO_TIEN_TO) {
    if (ten.toLowerCase().startsWith(tienTo.toLowerCase())) return THEO_MA[ma];
  }
  return null;
}

/** Trận đã đá xong thì KHÔNG hiện khối này — "xem ở đâu" cho trận tuần trước là vô nghĩa.
 *  Đo 9/9: 181/187 trang trong sitemap là trận đã đá, chỉ 6 trận sắp đá. */
export function conDaDuoc(kickoffUtc: string | null | undefined, now = new Date()): boolean {
  if (!kickoffUtc) return false;
  const t = new Date(kickoffUtc).getTime();
  if (Number.isNaN(t)) return false;
  return t > now.getTime();
}

/** Tên giải TIẾNG VIỆT trên bảng dự đoán (`HangDuDoan.giai`, đã qua tenGiaiViet) → mã giải.
 *  Khớp ĐÚNG NGUYÊN TÊN, không khớp tiền tố: "Ligue 1" ≠ "VĐQG Algeria", "Serie A" ≠ "VĐQG Brazil".
 *  Giải không có ở đây (giao hữu, tuyển Việt Nam…) → null, trang ẩn dòng kênh, không đoán. */
const THEO_TEN_VIET: Readonly<Record<string, string>> = {
  "Ngoại hạng Anh": "epl-2026",
  "Premier League": "epl-2026",
  "La Liga": "laliga-2026",
  "Serie A": "seriea-2026",
  Bundesliga: "bundesliga-2026",
  "Ligue 1": "ligue1-2026",
  "Cúp C1": "ucl-2026",
  "Champions League": "ucl-2026",
  "UEFA Champions League": "ucl-2026",
};

export function kenhTheoTenViet(giai: string | null | undefined): KenhGiai | null {
  const ma = giai ? THEO_TEN_VIET[giai.trim()] : undefined;
  return ma ? THEO_MA[ma] : null;
}
