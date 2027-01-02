import { describe, expect, it } from "vitest";
import { tranDaDaMoiNhat } from "./du-doan-luu-tru";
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

describe("theoTuoiSoLieu khi giải đã đá thêm mà máy chưa kéo được", () => {
  const GIO = 60 * 60 * 1000;
  it("trận đá sau giờ kéo số quá 36 tiếng thì coi là số cũ", () => {
    const r = theoTuoiSoLieu(GOC, LUC + 3 * NGAY, LUC + 36 * GIO + 1);
    expect([r.vongToi, r.ngayChot]).toEqual([null, "25/11/2026"]);
  });
  it("trận đá trong vòng 36 tiếng thì còn giữ nguyên", () => {
    expect(theoTuoiSoLieu(GOC, LUC + 3 * NGAY, LUC + 36 * GIO)).toBe(GOC);
  });
});

describe("tranDaDaMoiNhat", () => {
  const tran = (giai: string, gioUtc: string | null) => ({ ngay: "2027-01-02", gioUtc, giai, nha: "A", khach: "B", kq: [1, 0] as [number, number] });
  it("lấy giờ đá muộn nhất của đúng giải, bỏ trận không có giờ", () => {
    const kho = [tran("Spain La Liga", "2027-01-02T20:00:00Z"), tran("Spain La Liga", null), tran("Italy Serie A", "2027-01-03T20:00:00Z")];
    expect(tranDaDaMoiNhat("la-liga", kho)).toBe(Date.parse("2027-01-02T20:00:00Z"));
  });
  it("giải chưa có trận nào trong kho thì không có mốc", () => {
    expect(tranDaDaMoiNhat("ligue-1", [])).toBeUndefined();
  });
});
