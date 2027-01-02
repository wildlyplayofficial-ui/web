import { describe, expect, it } from "vitest";
import { choToiNhipSau, giuNong } from "./giu-nong";

describe("choToiNhipSau", () => {
  it("23:45 giờ VN thì chờ 16 phút, tới 00:01", () => {
    const luc = Date.parse("2026-12-28T23:45:00+07:00");
    expect(choToiNhipSau(luc)).toBe(16 * 60_000);
  });
});

describe("giuNong", () => {
  it("gọi thêm các tab ngày đọc từ /du-doan, trang lỗi không chặn trang sau", async () => {
    const goi: string[] = [];
    await giuNong("http://x", async (url) => {
      goi.push(url.slice("http://x".length));
      if (url === "http://x/") throw new Error("hong");
      return new Response(url.endsWith("/du-doan") ? '<a href="/du-doan/ngay-mai">' : "");
    });
    expect(goi).toContain("/du-doan/ngay-mai");
  });
});
