// Bản tĩnh TỐI THIỂU: chỉ các trang đủ nội dung mà không cần cơ sở dữ liệu.
// Dùng khi cả máy chủ web lẫn Supabase bị khoá. Cách chạy: xem README.md cạnh tệp này.
//
//   node <đường-tới>/chup.mjs http://localhost:3917 /tmp/ban-toi-thieu   (chạy trong apps/web)
//
// Thư mục đích phải chưa tồn tại. Script KHÔNG deploy.
import { cp, mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [GOC, DICH] = process.argv.slice(2);
if (!GOC || !DICH) throw new Error("Cách dùng: node chup.mjs <địa-chỉ-local> <thư-mục-đích>");
if (await stat(DICH).catch(() => null)) throw new Error(`${DICH} đã có, chọn thư mục mới`);

const SITE = "https://www.banhbong.net";
// /du-doan không nằm đây: bản chụp sẽ đứng ở một ngày không có dự đoán.
const TRANG = [
  "/",
  "/lich-thi-dau-bong-da-2027",
  "/lich-thi-dau-asian-cup-2027",
  "/world-cup-nu-2027",
  "/sea-games-2027",
  "/chung-ket-c1-2027",
  "/xem-bong-da-o-dau",
  "/about",
  "/responsible-play",
];

const ghi = (ten, noiDung) => writeFile(path.join(DICH, ten), noiDung);

async function layTrang(p) {
  const r = await fetch(new URL(p, GOC), { redirect: "manual" });
  if (r.status !== 200) throw new Error(`${p} trả ${r.status}`);
  return r;
}

// Đọc hết trang trước khi tạo thư mục: một trang hỏng thì không để lại bản dở.
const html = new Map();
for (const p of TRANG) html.set(p, await (await layTrang(p)).text());
// Bản tĩnh chỉ có /sitemap.xml: bỏ dòng khai sitemap khác (news-sitemap.xml sẽ trả 503).
const robots = (await (await layTrang("/robots.txt")).text()).replace(
  /^Sitemap:(?!.*\/sitemap\.xml\s*$).*\n?/gim,
  "",
);

await mkdir(DICH, { recursive: true });
await cp("public", DICH, { recursive: true });
await cp(".next/static", path.join(DICH, "_next/static"), { recursive: true });
// Ảnh chia sẻ vẽ động (/api/og/...) không có trên bản tĩnh: thay bằng ảnh có sẵn trong public/.
// `\u0026` là dấu & trong dữ liệu RSC nhúng cùng trang, phải ăn luôn để không sót đuôi địa chỉ.
const ANH_DONG = /https:\/\/www\.banhbong\.net\/api\/og\/(?:\\u0026|[^"\\\s<])+/g;
for (const [p, noiDung] of html) {
  await ghi(p === "/" ? "index.html" : `${p.slice(1)}.html`, noiDung.replace(ANH_DONG, `${SITE}/og-home.png`));
}
await ghi("robots.txt", robots);
for (const t of ["/favicon.ico", "/manifest.webmanifest"]) {
  await ghi(t.slice(1), Buffer.from(await (await layTrang(t)).arrayBuffer()));
}

const loc = TRANG.map((p) => `<url><loc>${SITE}${p === "/" ? "" : p}</loc></url>`).join("\n");
await ghi(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${loc}\n</urlset>\n`,
);

const link = TRANG.slice(1, 6)
  .map((p) => `<li><a href="${p}">${html.get(p).match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, "") ?? p}</a></li>`)
  .join("");
// Phải có 404.html: thiếu nó Pages trả trang chủ (200) cho mọi đường dẫn lạ.
await ghi(
  "404.html",
  `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Trang đang tạm nghỉ | banhbong.net</title><body style="font-family:system-ui;max-width:40rem;margin:3rem auto;padding:0 1rem;line-height:1.6"><h1>Trang này đang tạm nghỉ</h1><p>banhbong.net đang bảo trì một phần. Các trang sau vẫn xem được:</p><ul>${link}</ul><p><a href="/">Về trang chủ</a></p></body></html>\n`,
);

await cp(path.join(path.dirname(fileURLToPath(import.meta.url)), "_worker.js"), path.join(DICH, "_worker.js"));
process.stdout.write(`Đã chụp ${html.size} trang vào ${DICH}\n`);
