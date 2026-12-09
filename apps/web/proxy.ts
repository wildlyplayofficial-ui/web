import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { laBaiMayDe } from "@/lib/bai-may-de";
import { DOAN_LOC, KHOA_THEO_TRANG, chuanHoaQuery, maHoaQuery } from "@/lib/query-segment";

const ANALYSIS_SLUG_RE = /^\/analysis\/([^/]+)$/;
const DOAN_LOC_RE = new RegExp(`^/(${Object.keys(KHOA_THEO_TRANG).map((p) => p.slice(1)).join("|")})/${DOAN_LOC}(/|$)`);

/**
 * Next.js 16 Proxy — path-based i18n routing.
 *
 * Site chỉ còn tiếng Việt (Peter chốt 25/8, nối tiếp đợt gỡ 23/8): /en /th /es đã
 * 301 về bản VI ngay trong next.config, nên tới đây pathname thực tế chỉ còn /vi
 * hoặc không tiền tố.
 *
 * - /vi/... 301 và đường không tiền tố → /vi/... nay nằm trong next.config.ts (9/12/2026)
 * - ?lang=... on any path -> 301 strip the param (back to the bare canonical)
 * - Admin: kiểm cookie đăng nhập
 */
export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // ── Legacy ?lang= migration: 301 về đúng URL canonical, MỘT nhịp ──
  // Trước đây ?lang=th đẩy sang /th/<path>, rồi luật 301 trong next.config lại đẩy
  // tiếp về /<path> — hai nhịp cho một lần chuyển (đo prod 26/8: /keo?lang=th ->
  // /th/keo -> /keo). Site chỉ còn tiếng Việt nên bỏ thẳng tham số là xong.
  if (searchParams.has("lang")) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("lang");
    return NextResponse.redirect(url, 301);
  }

  // ── Bài máy đẻ thời WildlyPlay (lib/bai-may-de.ts) → 410 Gone ──
  // Đã noindex từ 2/9 nhưng vẫn trả 200 nên Google cứ bò lại; 410 báo "gỡ hẳn"
  // để Google bỏ nhanh hơn. Trang App Router không tự đặt được mã 410
  // (notFound() ra 404) nên chặn ở đây. Chỉ slug mang tiền tố máy đẻ mới tra DB.
  const analysisSlug = pathname.match(ANALYSIS_SLUG_RE)?.[1];
  if (analysisSlug && (await laBaiMayDe(analysisSlug))) {
    return new NextResponse(
      '<!doctype html><html lang="vi"><meta charset="utf-8"><title>Bài đã gỡ | banhbong.net</title><p>Bài này đã gỡ khỏi banhbong.net. <a href="/">Về trang chủ</a></p></html>',
      { status: 410, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } },
    );
  }

  // ── Trang mục lục có ?page/?league/... → đường nội bộ để ISR (lib/query-segment.ts) ──
  // Trang đọc `searchParams` bị Next coi là động: `revalidate` mất tác dụng, mỗi lượt
  // xem chạy một function (Vercel tạm khoá vì fluidCpuDuration). Ở đây ta đổi query
  // thành một đoạn đường dẫn; URL người dùng/Google thấy KHÔNG đổi.
  if (DOAN_LOC_RE.test(pathname)) {
    // Đoạn nội bộ không được mở trực tiếp (khỏi đẻ URL trùng).
    return new NextResponse(null, { status: 404 });
  }
  if (KHOA_THEO_TRANG[pathname] && (request.method === "GET" || request.method === "HEAD") && [...searchParams.keys()].length > 0) {
    const chuan = chuanHoaQuery(searchParams, pathname);
    const url = request.nextUrl.clone();
    url.pathname = chuan ? `/vi${pathname}/${DOAN_LOC}/${maHoaQuery(chuan)}` : `/vi${pathname}`;
    // Giữ `_rsc` (khoá cache điều hướng client), bỏ mọi tham số còn lại.
    const rsc = searchParams.get("_rsc");
    url.search = rsc ? `?_rsc=${encodeURIComponent(rsc)}` : "";
    return NextResponse.rewrite(url);
  }

  // ── Admin auth check ──
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const hasAuthCookie = request.cookies
      .getAll()
      .some((c) => c.name.startsWith("sb-") && c.name.endsWith("-auth-token"));

    if (!hasAuthCookie) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Còn lại: để next.config rewrite đường không tiền tố → /vi/... (tầng định tuyến, không chạy hàm).
  return NextResponse.next();
}

/**
 * 9/12/2026: proxy CHỈ chạy ở các đường thật sự cần xử lý (trước đây chạy trên mọi lượt
 * xem trang → mỗi lượt bot là một lần chạy hàm, Vercel khoá vì fluidCpuDuration).
 * Next đọc khối này lúc build nên phải viết tay từng dòng (không ghép từ KHOA_THEO_TRANG).
 */
export const config = {
  matcher: [
    { source: "/:path*", has: [{ type: "query", key: "lang" }] },
    "/analysis/:slug",
    "/(matches|news|analysis|archive|ket-qua)/loc-q/:path*",
    { source: "/(matches|news|analysis|archive|ket-qua)", has: [{ type: "query", key: "page" }] },
    { source: "/(matches|news|archive)", has: [{ type: "query", key: "league" }] },
    { source: "/archive", has: [{ type: "query", key: "month" }] },
    { source: "/archive", has: [{ type: "query", key: "result" }] },
    { source: "/ket-qua", has: [{ type: "query", key: "ngay" }] },
    "/admin/:path*",
  ],
};
