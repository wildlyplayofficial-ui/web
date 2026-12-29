/**
 * Trang bài nào ĐƯỢC mời Google lập chỉ mục (Peter chốt 9/11/2026).
 *
 * Bối cảnh: từ 4/9 Google bỏ chỉ mục gần hết site. Đo GSC 16 tháng (9/11): 460
 * URL trong sitemap, chỉ 66 từng có lượt hiện. Dọn: chỉ mời Google vào nhóm có
 * nhu cầu thật, phần còn lại noindex + rút khỏi sitemap. Trang vẫn sống, vẫn
 * follow, người đọc vào thẳng vẫn xem được.
 *
 * - Bài đăng chưa quá 21 ngày LUÔN được index (Jane góp 9/11): bài mới chưa kịp có
 *   lượt hiện, tắt luôn là giết nó từ trứng. Qua 21 ngày mới xét danh sách.
 * - /news: sau 21 ngày chỉ giữ tin từng có lượt hiện (danh sách cứng bên dưới).
 * - /analysis: giữ nhóm "xem giải X ở đâu / lịch thi đấu / mấy giờ" (khớp mẫu,
 *   tự áp cho bài mới cùng loại) + vài bài từng có lượt hiện.
 */
export const NEWS_GIU_INDEX = new Set([
  "aston-villa-chinh-thuc-ky-leon-goretzka-tu-do-tu-bayern-munich",
  "aston-villa-dat-thoa-thuan-toi-65-trieu-bang-cho-nicolas-jackson",
  "chung-ket-asean-cup-2026-viet-nam-thai-lan-lich-hai-luot-va-ba-cai-ten-dang-chu-y",
  "crystal-palace-chieu-mo-zavier-gozo-tu-real-salt-lake-chinh-thuc",
  "curtis-jones-chinh-thuc-roi-liverpool-sang-inter-milan",
  "ezri-konsa-chinh-thuc-gia-nhap-arsenal-hop-dong-4-nam",
  "joao-cancelo-tro-lai-barcelona-lan-thu-ba-hop-dong-3-mua-chinh-thuc",
  "liam-delap-chinh-thuc-gia-nhap-nottingham-forest-hop-dong-5-nam",
  "man-city-chinh-thuc-ky-ayyoub-bouaddi-hop-dong-5-nam",
  "man-united-chinh-thuc-ky-carlos-baleba-tu-brighton",
  "newcastle-chieu-mo-amar-dedic-tu-benfica-chinh-thuc",
  "nottingham-forest-dat-thoa-thuan-ky-luc-50-trieu-bang-cho-liam-delap",
  "tottenham-chinh-thuc-ky-savio-tu-manchester-city",
  "tottenham-dat-thoa-thuan-muon-omar-marmoush-nghia-vu-mua-60-trieu-bang",
  "vicario-roi-tottenham-sang-juventus-chinh-thuc",
]);

const ANALYSIS_GIU_INDEX = new Set([
  "ba-doi-len-hang-ngoai-hang-anh-2026-27-ai-tru-duoc",
  "lich-derby-dai-chien-ngoai-hang-anh-2026-27",
  // 9/11: bỏ "thu-hang-arsenal-coventry..." — BXH sau vòng 1, ~500 chữ, đã cũ.
]);

/** Bài "xem ở đâu / lịch thi đấu / mấy giờ" — nhóm duy nhất từng ăn click. */
const MAU_TRANG_LICH = /^(xem-.*-o-dau|lich-thi-dau-|.*-da-may-gio-)/;

/** Trang lịch/xem ở đâu theo CẢ MÙA (bỏ bài lịch từng vòng — qua vòng là cũ) — trang chủ trỏ vào nhóm này. */
export function laTrangLichCaMua(slug: string): boolean {
  // ASEAN Cup 2026 đá xong 5/10 — giải đã hết, không đưa lên trang chủ.
  return MAU_TRANG_LICH.test(slug) && !/-vong-\d/.test(slug) && !slug.includes("asean-cup-2026");
}

/** Bài blog lịch / BXH / xem ở đâu theo cả mùa — trang chủ trỏ vào nhóm này.
 *  Bỏ lịch "cuối tuần" (qua tuần là cũ) và ASEAN Cup 2026 (đá xong 5/10). */
export function laBlogLichCaMua(slug: string): boolean {
  return /^(xem-.*-o-dau|lich-thi-dau-|bxh-)/.test(slug) && !slug.includes("cuoi-tuan") && !slug.includes("asean-cup-2026");
}

/** Bài trụ lâu năm (lịch cả mùa / xem ở đâu / mấy giờ + bài giữ index) — trang giải trỏ vào nhóm này. */
export function laBaiTru(slug: string): boolean {
  return laTrangLichCaMua(slug) || ANALYSIS_GIU_INDEX.has(slug);
}

const HAN_BAI_MOI_MS = 21 * 24 * 3_600_000;

function conMoi(ngayDang: string | null | undefined): boolean {
  const t = ngayDang ? Date.parse(ngayDang) : NaN;
  return Number.isFinite(t) && Date.now() - t < HAN_BAI_MOI_MS;
}

/** Tin dưới ngưỡng này là tin mỏng (12/11): noindex + không nộp sitemap, dù mới hay trong danh sách giữ. */
export const NEWS_TOI_THIEU_CHU = 400;

/** Đếm chữ thân bài, bỏ thẻ HTML/ký hiệu markdown. Không có thân bài → 0. */
export function demChu(body: string | null | undefined): number {
  if (!body) return 0;
  const chu = body
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>`~\[\]()|-]+/g, " ")
    .trim();
  return chu ? chu.split(/\s+/).length : 0;
}

/** `soChu` không truyền = chưa đo (giữ luật cũ); truyền thì tin dưới NEWS_TOI_THIEU_CHU không được index. */
export function newsDuocIndex(slug: string, ngayDang?: string | null, soChu?: number): boolean {
  if (soChu !== undefined && soChu < NEWS_TOI_THIEU_CHU) return false;
  return conMoi(ngayDang) || NEWS_GIU_INDEX.has(slug);
}

export function analysisDuocIndex(slug: string, ngayDang?: string | null): boolean {
  // 9/11: bài lịch TỪNG VÒNG (vòng 1/3/4…) và ASEAN Cup 2026 đã đá xong → noindex,
  // chỉ giữ index bài lịch cả mùa. Trang vẫn mở cho người vào thẳng.
  return conMoi(ngayDang) || laTrangLichCaMua(slug) || ANALYSIS_GIU_INDEX.has(slug);
}

/**
 * GIẢI ĐƯỢC INDEX trang trận /du-doan/{slug} (Peter chốt 15/11/2026): CHỈ 5 giải lớn + Cúp C1.
 * Giải khác: trang vẫn sống cho người đọc nhưng noindex,follow + không vào sitemap + link nofollow.
 * MUỐN INDEX MỌI GIẢI: đổi hằng này thành /./ — mọi nơi (robots, sitemap, rel link) đọc từ đây.
 * So trên tên đang hiển thị (tên Việt qua tenGiaiViet, không thì tên gốc PredictZ); khớp cả câu
 * nên "VĐQG Brazil" (Brazil Serie A), "Algeria Ligue 1", Copa del Rey… không lọt.
 */
export const GIAI_INDEX_TRAN =
  /^((england )?premier league|ngoại hạng anh|(spain )?la ?liga|(italy )?serie a|(germany )?bundesliga|(france )?ligue 1|(uefa )?champions league|cúp c1)$/i;

/**
 * Trang trận được index khi: (giải nằm trong GIAI_INDEX_TRAN HOẶC có đội Việt Nam) VÀ đủ dữ liệu.
 * - Trang tệp tuần `tuan-…`: đủ số liệu viết nhận định (`mong === false`, ngưỡng ở
 *   lib/tran-nhan-dinh-so.ts: có tỷ số dự đoán + phong độ hai đội hoặc đối đầu).
 * - Bài tay `nhan-dinh-…`: luôn có thân bài nên chỉ xét giải.
 */
/** Trận có tuyển/đội Việt Nam được index dù giải nằm ngoài GIAI_INDEX_TRAN (Peter gật 16/11/2026). */
export const DOI_VIET_NAM = /vi[eệ]t nam|vietnam/i;

export function tranDuocIndex(h: { slug: string; giai: string; nha?: string; khach?: string; mong?: boolean }): boolean {
  const vietNam = DOI_VIET_NAM.test(h.nha ?? "") || DOI_VIET_NAM.test(h.khach ?? "");
  if (!vietNam && !GIAI_INDEX_TRAN.test(h.giai.trim())) return false;
  // 7/12: trang tệp tuần `tuan-…` KHÔNG index nữa. Đo 7/12: 21 trang ~1.200 chữ, độ giống nhau 25–34%
  // (cùng khuôn), Google "Crawled – not indexed" hết; qua ngày đá là hết giá trị. Bài tay `nhan-dinh-…` giữ.
  return !h.slug.startsWith("tuan-");
}

/**
 * GỌN SITEMAP (Peter chốt 14/11/2026): GSC hiện từ 754 (tháng 8) còn 8 (tháng 11), Google
 * "đã thu thập/phát hiện – chưa lập chỉ mục" gần hết site. Thôi đẻ trang theo khuôn; sitemap
 * từ 202 URL rút còn ~60 trang đáng index. Trang khuôn mỏng rút khỏi sitemap thì đặt
 * NOINDEX_FOLLOW; trang có nội dung thật rút khỏi sitemap thì vẫn index (chỉ thôi mời).
 * Không xoá route, không 404 trang nào.
 */
export const NOINDEX_FOLLOW = { index: false, follow: true } as const;

/** Guide đủ dài, không phải biến thể từng mức tỷ lệ (keo-0-5, keo-goc-8-5…) — chỉ các guide này index + vào sitemap.
 *  Guide có tiêu đề dùng chữ cấm (luật Over/Under 14/11) không vào danh sách. */
// 19/11 Peter gật: rút cả 3 guide kèo (Google "Crawled - not indexed", lệch chủ đề trang dự đoán)
// → noindex,follow + ra khỏi sitemap. Không xoá route.
const GUIDE_GIU_INDEX = new Set<string>([]);
export const guideDuocIndex = (slug: string): boolean => GUIDE_GIU_INDEX.has(slug);

/** Hub /doi/{slug}: chỉ hub Việt Nam đủ nội dung (~950 chữ); hub CLB chỉ là danh sách link (~270–410 chữ, đo 14/11). */
const DOI_GIU_INDEX = new Set(["vietnam"]);
export const doiDuocIndex = (slug: string): boolean => DOI_GIU_INDEX.has(slug);

/**
 * Blog quá hạn (7/12): bài gắn ngày trận / tháng cụ thể, qua ngày là hết giá trị → noindex,follow + rút
 * khỏi sitemap. Khớp theo mẫu nên bài mới cùng loại tự áp. Bài trụ không gắn ngày không bị đụng.
 * - `…-{d}-{m}-{yyyy}` (nhan-dinh-…-17-11-2026): hết hạn sau ngày đó.
 * - `lich-thi-dau-…-thang-{m}-{yyyy}`: hết hạn khi sang tháng sau.
 * Giờ VN (UTC+7) cho ngày trận.
 */
export function blogDuocIndex(slug: string, now: number = Date.now()): boolean {
  const homNay = new Date(now + 7 * 3_600_000).toISOString().slice(0, 10);
  const ngay = slug.match(/^nhan-dinh-.*-(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (ngay) return `${ngay[3]}-${ngay[2].padStart(2, "0")}-${ngay[1].padStart(2, "0")}` >= homNay;
  const thang = slug.match(/^lich-thi-dau-.*-thang-(\d{1,2})-(\d{4})$/);
  if (thang) return `${thang[2]}-${thang[1].padStart(2, "0")}` >= homNay.slice(0, 7);
  return true;
}

/** Trang giải (/competitions/{slug}) vào sitemap: giải lớn. World Cup 2026 đã xong, trang noindex nên không mời (27/12). */
export const GIAI_BXH_SITEMAP = new Set(["premier-league", "la-liga", "serie-a", "bundesliga", "ligue-1", "champions-league"]);

/** 5 giải lớn tự dựng bảng từ trận đã đá khi nguồn trả rỗng, nên luôn có nội dung. */
const GIAI_BXH_TU_DUNG = new Set(["premier-league", "la-liga", "serie-a", "bundesliga", "ligue-1"]);
/**
 * Trang giải /competitions/{slug} được index khi có bảng xếp hạng thật (16/11: World Cup 2026 đã
 * xong, nguồn trả rỗng, trang chỉ còn ~54 chữ "Chưa có dữ liệu" mà vẫn index + nằm trong sitemap).
 * Không có bảng → noindex,follow + rút khỏi sitemap.
 */
export const giaiBxhDuocIndex = (slug: string, soDongBang: number): boolean =>
  GIAI_BXH_TU_DUNG.has(slug) || soDongBang > 0;

/** Trang trận /du-doan/{slug} chỉ vào sitemap khi đá trong N ngày tới (giờ VN, tính cả hôm nay). */
export const SO_NGAY_TRAN_SITEMAP = 3;

/** Bài blog vào sitemap: bỏ lịch "cuối tuần" (qua tuần là cũ) và ASEAN Cup 2026 (đá xong 5/10) — bài vẫn index; bài quá hạn (blogDuocIndex) thì noindex luôn. */
export const blogVaoSitemap = (slug: string): boolean => !slug.includes("cuoi-tuan") && !slug.includes("asean-cup-2026") && blogDuocIndex(slug);

/** Bài /analysis vào sitemap: chỉ nhóm "xem … ở đâu". Bài lịch/mấy giờ vẫn index theo analysisDuocIndex. */
export const analysisVaoSitemap = (slug: string): boolean => /^xem-.*-o-dau/.test(slug);

/** Nhóm sitemap con (12/11):/sitemap/{id}.xml, mỗi nhóm một dòng riêng trong Search Console.
 *  Mục lục /sitemap.xml liệt kê các nhóm này — xem app/sitemap.xml/route.ts. */
export const NHOM_SITEMAP = ["static", "blog", "analysis", "news", "du-doan"] as const;
export type NhomSitemap = (typeof NHOM_SITEMAP)[number];
