import { describe, expect, it } from "vitest";
import { theoTuoiSoLieu, type HubGiaiData } from "./giai-hub";

const GOC: HubGiaiData = {
  nguon: "thử",
  capNhat: "2026-11-24T18:30:00Z",
  coTreoGio: true,
  vongXong: 11,
  vongToi: 12,
  top: { ban: [], kienTao: [], xg: [], xa: [], cuuThua: [] },
  vang: [],
  ketQua: [],
  sapTreo: [{ ten: "A", doi: "B", ghiChu: "4 thẻ vàng" }],
};
const NGAY = 24 * 60 * 60 * 1000;
const LUC = Date.parse(GOC.capNhat);

describe("theoTuoiSoLieu", () => {
  it("đúng 14 ngày thì còn giữ nguyên", () => {
    expect(theoTuoiSoLieu(GOC, LUC + 14 * NGAY)).toBe(GOC);
  });
  it("quá 14 ngày thì bỏ vòng tới và sắp treo giò, giữ vòng đã đá", () => {
    const r = theoTuoiSoLieu(GOC, LUC + 14 * NGAY + 1);
    expect([r.vongToi, r.sapTreo, r.vongXong]).toEqual([null, undefined, 11]);
  });
  it("ngày chốt tính theo giờ Việt Nam", () => {
    expect(theoTuoiSoLieu(GOC, LUC + 30 * NGAY).ngayChot).toBe("25/11/2026");
  });
});
