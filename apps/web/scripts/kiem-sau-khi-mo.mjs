// Kiểm SEO sau khi web mở lại: đi hết URL trong sitemap, báo trang nào Google không lấy được.
// Chỉ đọc (GET). Chạy: node apps/web/scripts/kiem-sau-khi-mo.mjs [https://www.banhbong.net]
// Thoát mã 1 nếu có LỖI. CHÚ Ý chỉ để xem lại, không làm thoát lỗi.
// Đếm chữ lấy phần trong <main> (không có thì cả trang), nên là số gần đúng.

const GOC = (process.argv[2] ?? "https://www.banhbong.net").replace(/\/$/, "");
// Sitemap luôn khai tên miền thật; khi kiểm bản chạy chỗ khác thì đổi sang GOC.
const TEN_MIEN_THAT = "https://www.banhbong.net";
const IT_CHU = 250;
const SONG_SONG = 4;
// Chỉ slug trận (tuan-ngày-… hoặc nhan-dinh-…), không tính trang ngày và trang giải.
const LINK_TRAN = /href=["']\/du-doan\/(tuan-\d{4}-\d{2}-\d{2}-|nhan-dinh-)[^"']*["']/;
const UA = "Mozilla/5.0 (compatible; banhbong-kiem-seo/1.0)";

const in_ = (dong) => process.stdout.write(`${dong}\n`);
const doiGoc = (url) => url.replace(TEN_MIEN_THAT, GOC);
const boGach = (url) => url.replace(/\/$/, "");

async function lay(url) {
  try {
    const r = await fetch(url, { redirect: "manual", headers: { "user-agent": UA }, signal: AbortSignal.timeout(30_000) });
    return { ma: r.status, than: await r.text(), dau: r.headers };
  } catch (e) {
    return { ma: 0, than: "", dau: new Headers(), loi: e.cause?.code ?? e.message };
  }
}

const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));

function the(html, ten, thuocTinh, giaTri, lay_) {
  for (const [t] of html.matchAll(new RegExp(`<${ten}\\b[^>]*>`, "gi"))) {
    if (new RegExp(`\\b${thuocTinh}=["']${giaTri}["']`, "i").test(t)) {
      return t.match(new RegExp(`\\b${lay_}=["']([^"']*)["']`, "i"))?.[1];
    }
  }
  return undefined;
}

function demChu(html) {
  const than = html.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? html;
  const chu = than.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ");
  return chu.split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t)).length;
}

async function kiemTrang(urlSitemap) {
  const url = doiGoc(urlSitemap);
  const { ma, than, dau, loi: loiMang } = await lay(url);
  if (ma !== 200) return { url, loi: [`trả ${ma || loiMang}${dau.get("location") ? ` → ${dau.get("location")}` : ""}`], chuY: [] };
  const loi = [];
  const chuY = [];
  const robots = `${the(than, "meta", "name", "robots", "content") ?? ""} ${dau.get("x-robots-tag") ?? ""}`;
  if (/noindex/i.test(robots)) loi.push("noindex mà vẫn nằm trong sitemap");
  const canonical = the(than, "link", "rel", "canonical", "href");
  if (!canonical) chuY.push("không có canonical");
  else if (boGach(canonical) !== boGach(urlSitemap)) loi.push(`canonical trỏ chỗ khác: ${canonical}`);
  if (!/<h1\b/i.test(than)) chuY.push("không có h1");
  if (!/href=["'](https:\/\/www\.banhbong\.net)?\/du-doan["'/]/.test(than)) loi.push("không có link về /du-doan");
  const chu = demChu(than);
  if (chu < IT_CHU) chuY.push(`ít chữ (${chu})`);
  return { url, loi, chuY, than };
}

async function chay() {
  const robots = await lay(`${GOC}/robots.txt`);
  if (robots.ma !== 200) return [`robots.txt trả ${robots.ma || robots.loi}`];
  const mucLuc = await lay(`${GOC}/sitemap.xml`);
  if (mucLuc.ma !== 200) return [`sitemap.xml trả ${mucLuc.ma || mucLuc.loi}`];
  const loiChung = [];
  const urls = new Set();
  for (const nhom of locs(mucLuc.than)) {
    const r = await lay(doiGoc(nhom));
    const trong = r.ma === 200 ? locs(r.than) : [];
    if (trong.length === 0) loiChung.push(`${doiGoc(nhom)}: ${r.ma === 200 ? "rỗng" : `trả ${r.ma || r.loi}`}`);
    trong.forEach((u) => urls.add(u));
  }
  if (urls.size === 0) return [...loiChung, "sitemap không có URL nào"];

  const ds = [...urls];
  const ketQua = [];
  for (let i = 0; i < ds.length; i += SONG_SONG) {
    ketQua.push(...(await Promise.all(ds.slice(i, i + SONG_SONG).map(kiemTrang))));
  }
  const hub = ketQua.find((k) => boGach(k.url) === `${GOC}/du-doan`);
  if (!hub) loiChung.push("/du-doan không có trong sitemap");
  else if (hub.than && !LINK_TRAN.test(hub.than)) loiChung.push("/du-doan không có link trận nào");

  for (const k of ketQua) {
    for (const l of k.loi) loiChung.push(`${k.url}: ${l}`);
    for (const c of k.chuY) in_(`CHÚ Ý ${k.url}: ${c}`);
  }
  in_(`Đã kiểm ${ds.length} URL trong sitemap.`);
  return loiChung;
}

const loi = await chay();
loi.forEach((l) => in_(`LỖI ${l}`));
in_(loi.length ? `${loi.length} lỗi.` : "Không có lỗi.");
process.exitCode = loi.length ? 1 : 0;
