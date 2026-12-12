// Chụp web đang chạy trên máy (next start) thành thư mục HTML tĩnh cho Cloudflare Pages.
// Dùng khi máy chủ thật bị khoá: giữ các trang chính trả 200 để Google không bỏ.
//
//   npm run build && npm run start -- -p 3917
//   node scripts/chup-ban-tinh.mjs http://localhost:3917 /tmp/ban-tinh   (chạy trong apps/web)
//
// Thư mục đích phải chưa tồn tại. Script KHÔNG deploy.
import { cp, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const [GOC, DICH] = process.argv.slice(2);
if (!GOC || !DICH) throw new Error("Cách dùng: node scripts/chup-ban-tinh.mjs <địa-chỉ-local> <thư-mục-đích>");
if (await stat(DICH).catch(() => null)) throw new Error(`${DICH} đã có, chọn thư mục mới`);

const SITE = /^https?:\/\/(www\.)?banhbong\.net/;
const TOI_DA_TRANG = 1500;
const SITEMAP = ["static", "blog", "analysis", "du-doan", "news"].map((s) => `/sitemap/${s}.xml`);
const TEP_LE = ["/robots.txt", "/sitemap.xml", "/sitemap-index.xml", "/news-sitemap.xml", "/manifest.webmanifest", "/favicon.ico", ...SITEMAP];
const BO_QUA = /^\/(_next|api|admin|tma)(\/|$)|\.[a-z0-9]{2,11}$/i;

const ghi = (dong) => process.stdout.write(`${dong}\n`);
const lay = (p) => fetch(new URL(p, GOC), { redirect: "manual" });
const tenTep = (p) => (p === "/" ? "index.html" : `${p.slice(1)}.html`);
const veDuong = (u) => u.replace(SITE, "") || "/";

async function luu(ten, noiDung) {
  const f = path.join(DICH, ten);
  await mkdir(path.dirname(f), { recursive: true });
  await writeFile(f, noiDung);
}

const trongSitemap = new Set();
for (const s of SITEMAP) {
  const r = await lay(s);
  if (!r.ok) throw new Error(`${s} trả ${r.status}`);
  for (const [, u] of (await r.text()).matchAll(/<loc>([^<]+)/g)) trongSitemap.add(veDuong(u.trim()));
}

await mkdir(DICH, { recursive: true });
await cp("public", DICH, { recursive: true });
await cp(".next/static", path.join(DICH, "_next/static"), { recursive: true });

// 1) Bò từ các trang trong sitemap theo link nội bộ.
const hang = [...trongSitemap];
const daThay = new Set(hang);
const chuyenDaBo = [];
const chanIndex = [];
let soTrang = 0;
let soAnhToiUu = 0;

const themVaoHang = (p) => {
  if (!p.startsWith("/") || p.startsWith("//") || BO_QUA.test(p) || daThay.has(p)) return;
  daThay.add(p);
  hang.push(p);
};

while (hang.length) {
  const p = hang.shift();
  const r = await lay(p);
  if (r.status >= 300 && r.status < 400) {
    // Có trang của Next trả header Location lặp đôi ("/a, /a"): chỉ lấy phần đầu.
    const toi = veDuong((r.headers.get("location") ?? "/du-doan").split(", ")[0]);
    chuyenDaBo.push([p, toi, r.status]);
    themVaoHang(toi.split(/[?#]/)[0]);
    continue;
  }
  const loai = r.headers.get("content-type") ?? "";
  if (r.status !== 200 || !loai.includes("text/html")) {
    if (trongSitemap.has(p)) throw new Error(`Trang trong sitemap ${p} trả ${r.status}`);
    // Trang cần cơ sở dữ liệu: chuyển tạm (302) về trang dự đoán, không trả 404.
    chuyenDaBo.push([p, "/du-doan", 302]);
    continue;
  }
  const html = await r.text();
  if (++soTrang > TOI_DA_TRANG) throw new Error(`Quá ${TOI_DA_TRANG} trang, dừng`);
  soAnhToiUu += html.split("/_next/image?").length - 1;
  await luu(tenTep(p), html);
  if (!trongSitemap.has(p) && !/<meta name="robots" content="[^"]*noindex/.test(html)) chanIndex.push(p);
  for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    themVaoHang(veDuong(href.replaceAll("&amp;", "&")).split(/[?#]/)[0]);
  }
}

// 2) Tệp lẻ + trang 404.
for (const t of TEP_LE) {
  const r = await lay(t);
  if (r.ok) await luu(t.slice(1), Buffer.from(await r.arrayBuffer()));
  else ghi(`BỎ ${t}: ${r.status}`);
}
await luu("404.html", await (await lay("/trang-khong-ton-tai-404")).text());

// 3) Đổi luật 301 của next.config sang cú pháp _redirects.
const manifest = JSON.parse(await readFile(".next/routes-manifest.json", "utf8"));
const luat = [];
const khongDoiDuoc = [];
for (const r of manifest.redirects) {
  if (r.internal || r.has || r.missing) continue;
  const nhom = r.source.match(/:lang\(([a-z|]+)\)/);
  for (const lang of nhom ? nhom[1].split("|") : [""]) {
    const nguon = (nhom ? r.source.replace(nhom[0], lang) : r.source).replace(/:path\*$/, "*");
    const toi = r.destination.replace(/:path\*$/, ":splat");
    // Pages chỉ nhận tham số chiếm trọn một đoạn đường.
    if (/[^/]:|\(/.test(nguon)) khongDoiDuoc.push(r.source);
    else if (!daThay.has(nguon) || chuyenDaBo.some(([p]) => p === nguon)) luat.push([nguon, toi, r.statusCode ?? 308]);
  }
}
const daCo = new Set(luat.map(([nguon]) => nguon));
const tatCa = [...chuyenDaBo.filter(([p]) => !daCo.has(p)), ...luat];
const dong = (ds) => ds.map((x) => x.join(" ")).join("\n");
const coThamSo = ([nguon]) => /[*:]/.test(nguon);
const tinh = tatCa.filter((x) => !coThamSo(x));
const dongLuat = tatCa.filter(coThamSo);
if (tinh.length > 2000 || dongLuat.length > 100) throw new Error(`_redirects quá giới hạn: ${tinh.length}/${dongLuat.length}`);
await luu("_redirects", `${dong([...tinh, ...dongLuat])}\n`);

// 4) Trang ngoài sitemap mà chưa noindex (thường rỗng vì thiếu cơ sở dữ liệu) thì chặn ở header.
const dauNoindex = ["https://:project.pages.dev/*", ...chanIndex].map((p) => `${p}\n  X-Robots-Tag: noindex`);
if (dauNoindex.length > 100) throw new Error(`_headers quá 100 luật: ${dauNoindex.length}`);
await luu("_headers", `${dauNoindex.join("\n")}\n`);

ghi(`Trang lưu: ${soTrang} (trong sitemap ${trongSitemap.size}, chặn index thêm ${chanIndex.length})`);
ghi(`Chuyển hướng: ${tinh.length} cố định, ${dongLuat.length} có tham số`);
ghi(`Luật 301 không đổi được: ${[...new Set(khongDoiDuoc)].join(" ") || "không"}`);
ghi(`Ảnh /_next/image trong HTML: ${soAnhToiUu}`);
ghi(`Chặn index thêm: ${chanIndex.join(" ")}`);
