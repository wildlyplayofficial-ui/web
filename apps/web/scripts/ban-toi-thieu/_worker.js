// Cloudflare Pages (advanced mode): trang có trong bản chụp thì trả bình thường,
// còn lại trả 503. Google coi 5xx là lỗi tạm; 4xx (kể cả 402) thì gỡ URL khỏi chỉ mục.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "banhbong.net") {
      url.hostname = "www.banhbong.net";
      return Response.redirect(url.toString(), 301);
    }

    // next/image không chạy trên bản tĩnh: trả thẳng ảnh gốc nằm trong public/.
    let tep = request;
    const anh = url.searchParams.get("url");
    if (url.pathname === "/_next/image" && anh?.startsWith("/") && !anh.startsWith("//")) {
      tep = new Request(new URL(anh, url), request);
    }

    const goc = await env.ASSETS.fetch(tep);
    const tra =
      goc.status === 404
        ? new Response(goc.body, {
            status: 503,
            headers: {
              "content-type": "text/html; charset=utf-8",
              "retry-after": "86400",
              "cache-control": "no-store",
            },
          })
        : new Response(goc.body, goc);
    if (url.hostname.endsWith(".pages.dev")) tra.headers.set("x-robots-tag", "noindex");
    return tra;
  },
};
