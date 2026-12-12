import type { NextConfig } from "next";
import { HUB_GIAI } from "./lib/duong-hub-giai";

/** 16/11/2026 (Peter gật gộp trang giải): mỗi giải MỘT hub — xem lib/duong-hub-giai.ts.
 *  /du-doan/{giai}, /thong-so/{giai}, /form/{giai} của giải có hub → 301 thẳng về hub, một nhịp.
 *  /form/{giai} còn lại → /thong-so/{giai} (hub của giải chỉ có số liệu đội). */
const GIAI_XG_CO_HUB = ["ngoai-hang-anh", "la-liga", "serie-a", "bundesliga", "ligue-1"];
const LUAT_GOP_GIAI = [
  ...Object.entries(HUB_GIAI).map(([giai, hub]) => [`/du-doan/${giai}`, hub]),
  ...GIAI_XG_CO_HUB.flatMap((giai) => [[`/thong-so/${giai}`, HUB_GIAI[giai]], [`/form/${giai}`, HUB_GIAI[giai]]]),
  ["/form/:giai", "/thong-so/:giai"],
].flatMap(([source, destination]) => [
  { source, destination, statusCode: 301 as const },
  { source: `/:lang(en|vi|th|es)${source}`, destination, statusCode: 301 as const },
]);

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Mục lục sitemap: xem app/sitemap-index.xml/route.ts.
      { source: "/sitemap.xml", destination: "/sitemap-index.xml" },
      // Serve /daily-line/* from /goalline/* code. Chỉ còn 'vi': proxy viết lại
      // đường không tiền tố thành /vi/... trước khi tới đây, còn /en /th /es đã 301
      // mất ở luật redirect bên dưới. Bỏ en|th|es khỏi đây để nếu luật 301 kia có
      // hỏng thì cũng không còn đường nào render ra được trang ngoại ngữ.
      { source: "/:lang(vi)/daily-line", destination: "/:lang/goalline" },
      { source: "/:lang(vi)/daily-line/:path*", destination: "/:lang/goalline/:path*" },
      // 9/12/2026: đường không tiền tố → /vi/... (trước đây proxy.ts làm việc này trên MỌI
      // lượt xem, kể cả trang đã đệm sẵn → mỗi lượt bot là một lần chạy hàm, Vercel khoá vì
      // fluidCpuDuration). Rewrite ở đây do tầng định tuyến xử, không chạy hàm.
      // Luật afterFiles: tệp public/ và route tĩnh (api, admin, tma, sitemap...) được phục vụ trước.
      { source: "/", destination: "/vi" },
      {
        source: "/:path((?!vi/|vi$|api/|api$|admin/|admin$|tma/|tma$|_next/|sitemap|news-sitemap|robots\\.txt|manifest|favicon).+)",
        destination: "/vi/:path",
      },
    ];
  },
  async redirects() {
    return [
      // banhbong.net (không www) đang trả 200 song song với www → Google thấy 2 bản.
      // Gom hết về www (canonical đã là www).
      { source: "/:path*", has: [{ type: "host", value: "banhbong.net" }], destination: "https://www.banhbong.net/:path*", permanent: true },
      // Bỏ hẳn ba bản ngoại ngữ (Nick + Peter chốt 23/8) — site chỉ còn tiếng Việt.
      // 301 để gom hết tín hiệu về bản VI thay vì để 3.264 URL bốn thứ tiếng chia
      // nhau ngân sách bò của một domain mới. Hai luật bắt-tất-cả đã dời xuống CUỐI
      // danh sách (10/9) — xem chú thích ở đó.
      //
      // LUẬT CHUNG cho mọi dòng dưới đây: đích phải là ĐƯỜNG CUỐI, không mang lại
      // tiền tố /:lang. Viết đích là /:lang/... thì proxy còn phải cắt tiền tố thêm
      // một nhịp nữa (apps/web/proxy.ts) — đo 10/9: 77 địa chỉ đi 2-4 nhịp vì lỗi này.
      // 11/11/2026 (Peter "gộp tác giả"): bài nhận định ký tên 5 chuyên gia, hồ sơ nằm chung
      // trên /about → trang Chú Tám Banh cũ dồn về đó.
      // 12/11/2026 (Peter "phần xiên để riêng"): kèo xiên rời /du-doan thành /keo-xien.
      // 14/11/2026 (Peter: bỏ hẳn chữ "tài xỉu", dùng Over/Under): URL cũ 301 sang URL mới, một nhịp.
      // 14/11/2026 (Peter "mình quan trọng là dự đoán"): bài nhận định trận dời từ /blog sang
      // trang dự đoán của trận (trang đó giờ mang cả thân bài); trang khuôn tuần cùng trận dồn về đó.
      { source: "/blog/nhan-dinh-na-uy-vs-xu-wales-15-11-2026", destination: "/du-doan/nhan-dinh-na-uy-vs-xu-wales-15-11-2026", statusCode: 301 },
      { source: "/blog/nhan-dinh-bo-dao-nha-vs-dan-mach-15-11-2026", destination: "/du-doan/nhan-dinh-bo-dao-nha-vs-dan-mach-15-11-2026", statusCode: 301 },
      { source: "/du-doan/tuan-2026-11-14-norway-wales", destination: "/du-doan/nhan-dinh-na-uy-vs-xu-wales-15-11-2026", statusCode: 301 },
      { source: "/du-doan/tuan-2026-11-14-portugal-denmark", destination: "/du-doan/nhan-dinh-bo-dao-nha-vs-dan-mach-15-11-2026", statusCode: 301 },
      { source: "/tai-xiu-hom-nay", destination: "/over-under-hom-nay", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/tai-xiu-hom-nay", destination: "/over-under-hom-nay", statusCode: 301 },
      { source: "/tai-xiu-ngay-mai", destination: "/over-under-ngay-mai", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/tai-xiu-ngay-mai", destination: "/over-under-ngay-mai", statusCode: 301 },
      { source: "/tai-xiu", destination: "/over-under-hom-nay", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/tai-xiu", destination: "/over-under-hom-nay", statusCode: 301 },
      { source: "/tai-xiu/:path*", destination: "/over-under/:path*", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/tai-xiu/:path*", destination: "/over-under/:path*", statusCode: 301 },
      { source: "/keo-xien/xien-tai-2-5", destination: "/keo-xien/xien-over-2-5", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/keo-xien/xien-tai-2-5", destination: "/keo-xien/xien-over-2-5", statusCode: 301 },
      { source: "/keo-xien/xien-xiu-2-5", destination: "/keo-xien/xien-under-2-5", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/keo-xien/xien-xiu-2-5", destination: "/keo-xien/xien-under-2-5", statusCode: 301 },
      { source: "/du-doan/xien", destination: "/keo-xien", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/du-doan/xien", destination: "/keo-xien", statusCode: 301 },
      { source: "/tac-gia/chu-tam-banh", destination: "/about#doi-ngu-chuyen-gia", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/tac-gia/chu-tam-banh", destination: "/about#doi-ngu-chuyen-gia", statusCode: 301 },
      // 14/11/2026 (Peter "bỏ đc k"): Daily Line chết — card cuối 7/7/2026, trang chỉ còn
      // "Hôm nay không có card". Cả cụm /daily-line + /goalline cũ dồn 301 về /du-doan,
      // một nhịp. Code app/[lang]/goalline giữ nguyên, chỉ không còn đường nào tới.
      { source: "/daily-line", destination: "/du-doan", statusCode: 301 },
      { source: "/daily-line/:path*", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/daily-line", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/daily-line/:path*", destination: "/du-doan", statusCode: 301 },
      { source: "/goalline", destination: "/du-doan", statusCode: 301 },
      { source: "/goalline/:path*", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/goalline", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/goalline/:path*", destination: "/du-doan", statusCode: 301 },
      // 2/9/2026: hai bài tổng kết chuyển nhượng đăng nhầm mục Phân tích, đã dời
      // sang Tin tức. Luật Peter chốt cùng ngày: MỌI nội dung chuyển nhượng vào
      // /news, kể cả bài tổng kết cả kỳ — /analysis chỉ để phân tích chuyên môn.
      { source: "/analysis/chuyen-nhuong-chelsea-he-2026", destination: "/news/chuyen-nhuong-chelsea-he-2026", permanent: true },
      { source: "/analysis/chuyen-nhuong-manchester-united-he-2026", destination: "/news/chuyen-nhuong-manchester-united-he-2026", permanent: true },
      { source: "/:lang(en|vi|th|es)/analysis/chuyen-nhuong-chelsea-he-2026", destination: "/news/chuyen-nhuong-chelsea-he-2026", permanent: true },
      { source: "/:lang(en|vi|th|es)/analysis/chuyen-nhuong-manchester-united-he-2026", destination: "/news/chuyen-nhuong-manchester-united-he-2026", permanent: true },
      // 301 redirect evergreen guides from /news/ to /guides/ (moved 28/6/2026)
      { source: "/news/what-is-asian-handicap", destination: "/guides/what-is-asian-handicap", permanent: true },
      { source: "/news/what-is-devigging", destination: "/guides/what-is-devigging", permanent: true },
      { source: "/news/no-play-discipline", destination: "/guides/no-play-discipline", permanent: true },
      { source: "/news/what-makes-a-good-tipster", destination: "/guides/what-makes-a-good-tipster", permanent: true },
      { source: "/:lang(en|vi|th|es)/news/what-is-asian-handicap", destination: "/guides/what-is-asian-handicap", permanent: true },
      { source: "/:lang(en|vi|th|es)/news/what-is-devigging", destination: "/guides/what-is-devigging", permanent: true },
      { source: "/:lang(en|vi|th|es)/news/no-play-discipline", destination: "/guides/no-play-discipline", permanent: true },
      { source: "/:lang(en|vi|th|es)/news/what-makes-a-good-tipster", destination: "/guides/what-makes-a-good-tipster", permanent: true },
      // 17/11/2026 (Peter duyệt): gỡ trang /transparency — thành tích chỉ để nội bộ.
      // /transparency + báo cáo tháng + /guides/transparency-report-* cũ dồn 301 về /du-doan, một nhịp.
      // 17/11/2026 (Peter gật): gỡ luôn /track-record — cùng lý do, thành tích chỉ coi nội bộ.
      { source: "/track-record", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/track-record", destination: "/du-doan", statusCode: 301 },
      { source: "/transparency", destination: "/du-doan", statusCode: 301 },
      { source: "/transparency/:path*", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/transparency", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/transparency/:path*", destination: "/du-doan", statusCode: 301 },
      { source: "/guides/transparency-report-:slug", destination: "/du-doan", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/guides/transparency-report-:slug", destination: "/du-doan", statusCode: 301 },
      // 301 migrate /standings -> /competitions (moved 9/7/2026, IA rebuild)
      { source: "/standings", destination: "/competitions", statusCode: 301 },
      { source: "/standings/:path*", destination: "/competitions/:path*", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/standings", destination: "/competitions", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/standings/:path*", destination: "/competitions/:path*", statusCode: 301 },
      // 301 redirect old articles from /news/ to /analysis/ (moved 10/7/2026, IA rebuild).
      // Only redirect prefixes that belong EXCLUSIVELY to old posts (posts table).
      // DO NOT redirect preview-*/result-*/standings-* — those are live news_items.
      { source: "/news/news-:slug", destination: "/analysis/news-:slug", statusCode: 301 },
      { source: "/news/no-play-:slug", destination: "/analysis/no-play-:slug", statusCode: 301 },
      { source: "/news/recap-:slug", destination: "/analysis/recap-:slug", statusCode: 301 },
      { source: "/news/analysis-:slug", destination: "/analysis/analysis-:slug", statusCode: 301 },
      { source: "/news/post-mortem-:slug", destination: "/analysis/post-mortem-:slug", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/news/news-:slug", destination: "/analysis/news-:slug", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/news/no-play-:slug", destination: "/analysis/no-play-:slug", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/news/recap-:slug", destination: "/analysis/recap-:slug", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/news/analysis-:slug", destination: "/analysis/analysis-:slug", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/news/post-mortem-:slug", destination: "/analysis/post-mortem-:slug", statusCode: 301 },
      // Guide slugs (specific, no prefix pattern)
      { source: "/news/how-de-vigging-works", destination: "/guides/what-is-devigging", permanent: true },
      { source: "/news/kelly-criterion-betting", destination: "/guides/kelly-criterion-betting", permanent: true },
      { source: "/:lang(en|vi|th|es)/news/how-de-vigging-works", destination: "/guides/what-is-devigging", permanent: true },
      { source: "/:lang(en|vi|th|es)/news/kelly-criterion-betting", destination: "/guides/kelly-criterion-betting", permanent: true },
      // 16/9/2026: hai bài cùng một trận derby Man Utd 0-1 Man City (bản 14/9 và bản
      // 16/9). Khoá chống trùng đang bắt theo slug/tiêu đề nên cùng sự kiện khác chữ
      // vẫn lọt — phải bắt theo CẶP ĐỘI + NGÀY ĐÁ. Peter chốt giữ bản 16/9 vì nó còn
      // trong cửa sổ 48h của Google News và đã nộp IndexNow; bản 14/9 đã rớt cửa sổ.
      {
        source: "/news/man-united-0-1-man-city-haaland-pro-ref-thua-nhan-sai-sot-var",
        destination: "/news/man-utd-thua-man-city-0-1-haaland-ghi-ban-pro-ref-thua-nhan-var-sai",
        statusCode: 301,
      },
      {
        source: "/:lang(en|vi|th|es)/news/man-united-0-1-man-city-haaland-pro-ref-thua-nhan-sai-sot-var",
        destination: "/news/man-utd-thua-man-city-0-1-haaland-ghi-ban-pro-ref-thua-nhan-var-sai",
        statusCode: 301,
      },
      // /giai/* là URL giải thời WildlyPlay, chưa từng được 301 sang IA mới.
      // Hậu quả đo được 23/8: `site:banhbong.net` chỉ trả về ĐÚNG MỘT URL và URL đó
      // là /giai/europa-league — đang 404. Thứ duy nhất Google biết về site là một
      // trang hỏng. Europa League không có trang riêng nên trỏ về danh sách giải;
      // các slug còn lại map 1-1 sang /competitions/.
      { source: "/giai/europa-league", destination: "/competitions", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/giai/europa-league", destination: "/competitions", statusCode: 301 },
      { source: "/giai", destination: "/competitions", statusCode: 301 },
      { source: "/giai/:path*", destination: "/competitions/:path*", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/giai", destination: "/competitions", statusCode: 301 },
      { source: "/:lang(en|vi|th|es)/giai/:path*", destination: "/competitions/:path*", statusCode: 301 },
      // Gộp trang giải về một hub (16/11) — đứng trước luật bắt-tất-cả ngoại ngữ để đi một nhịp.
      ...LUAT_GOP_GIAI,
      // BẮT-TẤT-CẢ ngoại ngữ — phải nằm CUỐI, sau mọi luật :lang cụ thể ở trên.
      // Đặt trên đầu (như trước 10/9) thì nó cướp hết: /en/goalline bị nó cắt tiền tố
      // thành /goalline rồi mới bị luật goalline bắt tiếp — hai nhịp. Nay luật cụ thể
      // bắt trước và trả thẳng đích cuối, cái này chỉ còn lo phần đuôi chưa ai nhận.
      { source: "/:lang(en|th|es)", destination: "/", statusCode: 301 },
      { source: "/:lang(en|th|es)/:path*", destination: "/:path*", statusCode: 301 },
      // /vi là bản trùng của đường không tiền tố (9/12/2026 dời từ proxy.ts về đây).
      { source: "/vi", destination: "/", statusCode: 301 },
      { source: "/vi/:path((?![/\\\\]|.*loc-q).*)", destination: "/:path", statusCode: 301 },
      // RSS feed redirect — must come before the catch-all /news/:slug* below
      { source: "/news/rss.xml", destination: "/api/analysis/rss", statusCode: 301 },
      // /news mở lại thành mục riêng (Peter 8/8) — bỏ 4 dòng 301 catch-all cũ.
      // Redirect slug bài cũ + guides + rss ở trên vẫn giữ để không gãy link.
    ];
  },
};

export default nextConfig;
