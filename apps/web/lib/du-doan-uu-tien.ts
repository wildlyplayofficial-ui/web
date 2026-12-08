/**
 * Thứ tự ưu tiên giải trên /du-doan: Cúp C1 và 5 giải lớn lên đầu, rồi Europa League,
 * Conference League, Nations League, còn lại xếp sau. Hàm THUẦN, import tương đối để vitest chạy được.
 */
import type { HangDuDoan } from "./du-doan-hang";

const THU_TU: readonly RegExp[] = [
  /champions league|cúp c1/i,
  /^(ngoại hạng anh|(english |england )?premier league)$/i,
  /^(spain )?la ?liga$/i,
  /^(italy )?serie a$/i,
  /^(germany )?bundesliga$/i,
  /^(france )?ligue 1$/i,
  /^(uefa )?europa league|cúp c2/i,
  /conference league|cúp c3/i,
  /^(uefa )?nations league/i,
];

/** Số giải lớn xếp trước hết (C1 + 5 giải) — dùng làm mốc "giải lớn". */
export const SO_GIAI_LON = 6;

/** 0 = Cúp C1 … 5 = Ligue 1, 6-8 = cúp châu Âu thứ cấp, 99 = giải khác. */
export function hangGiai(giai: string): number {
  const i = THU_TU.findIndex((re) => re.test(giai.trim()));
  return i < 0 ? 99 : i;
}

export const laGiaiLon = (giai: string) => hangGiai(giai) < SO_GIAI_LON;

/** Xếp tên giải: giải lớn theo thứ tự cố định, còn lại nhiều trận trước rồi theo tên. */
export function xepGiai(giais: readonly string[], dem: (g: string) => number): string[] {
  return [...giais].sort((a, b) => hangGiai(a) - hangGiai(b) || dem(b) - dem(a) || a.localeCompare(b));
}

/** Đội sức hút lớn: trận có đội này lên trước trong khối nổi bật (hội đồng 8/12: Barca–Man City phải trước Villarreal–Sabah). */
const DOI_LON = /\b(real madrid|barcelona|atl[eé]tico|man(chester)? city|man(chester)? (united|utd)|liverpool|arsenal|chelsea|tottenham|bayern|dortmund|psg|paris saint|inter|milan|juventus|napoli)\b/i;
export const soDoiLon = (h: HangDuDoan) => Number(DOI_LON.test(h.nha)) + Number(DOI_LON.test(h.khach));

/**
 * Trận nổi bật của một ngày: chỉ giải trong danh sách ưu tiên (C1, 5 giải lớn, Europa, Conference),
 * đã có tỷ số dự đoán; giải cao trước, cùng giải thì có bài nhận định rồi giờ đá sớm trước. Tối đa `toiDa`.
 */
export function tranNoiBat(trongNgay: readonly HangDuDoan[], toiDa = 4): HangDuDoan[] {
  return trongNgay
    .filter((h) => hangGiai(h.giai) <= 7 && h.du !== null)
    .sort(
      (a, b) =>
        hangGiai(a.giai) - hangGiai(b.giai) ||
        soDoiLon(b) - soDoiLon(a) ||
        Number(b.coBai) - Number(a.coBai) ||
        Number(!!b.logoNha && !!b.logoKhach) - Number(!!a.logoNha && !!a.logoKhach) ||
        a.kickoffUtc.localeCompare(b.kickoffUtc),
    )
    .slice(0, toiDa);
}
