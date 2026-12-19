# Chạy web banhbong trên Railway (đường dự phòng khi Vercel khoá)

Viết 14/12/2026. Chưa deploy. Web không dùng gì riêng của Vercel nên chạy được bằng
`next start`, không phải chuyển mã sang nền khác và không vướng giới hạn gói hay CPU mỗi lượt.

## Kiểm Supabase TRƯỚC (bước 0)

Trang dựng sẵn đọc Supabase ngay lúc build. Ghi chú 25/11 nói Supabase cũng bị khoá vì vượt
băng thông (`exceed_egress_quota`). Ngày 16/12 chưa kiểm lại được.

**Kiểm ngày 19/12 18:40: kho ảnh Supabase trả file bình thường** (ảnh trong `blog-images` trả
200/206, không phải 402). Khả năng cao khoá băng thông đã gỡ. Chưa kiểm được truy vấn dữ liệu
(cần khoá), nên vẫn xem Dashboard trước khi deploy. Kiểm lại, không cần khoá:

```bash
curl -sS -I https://rtsyrktpodspdobelyqs.supabase.co/storage/v1/object/public/blog-images/bia-world-cup-2026.jpg | head -1
```

- Mở Supabase Dashboard, xem dự án còn báo vượt hạn mức không.
- Nếu còn khoá: đừng deploy. Đổi nơi chạy web không giải quyết được. Cần chờ chu kỳ mới hoặc
  nâng gói Supabase (tốn tiền, Peter quyết).
- Ngày 18/12 đã thử trên nhánh #517 với máy chủ giả trả 402: `npm run build` hỏng, dừng ở
  `/api/analysis/rss` hoặc `/news-sitemap.xml` với lỗi kiểu
  `getAllAnalysisArticleSlugs: exceed_egress_quota`. Gặp lỗi này thì kiểm Supabase, đừng sửa mã.
- Cũng ngày 18/12, thử trường hợp web đã build xong rồi Supabase mới trả 402 (máy chủ giả):
  trang trận, blog, tin, nhận định chưa từng đệm trả 500, không phải 404, nên mã không tự báo
  "trang đã mất" cho Google. Trang giải đã đệm vẫn 200 (mới thử lúc đệm còn hạn). Slug lạ ở
  `/du-doan/` trả 404; đọc mã thì do danh sách bài rỗng đã đệm từ lúc build giả.

## Các bước (cần Peter hoặc Nick, vì đụng tài khoản và DNS)

1. Gộp PR #517 vào main (sửa luôn lỗi tsc đang làm main không build được).
2. Trong dự án Railway đang chạy worker: thêm một dịch vụ mới từ cùng repo, nhánh main.
   Để Root Directory là gốc repo.
3. Đặt biến `RAILWAY_DOCKERFILE_PATH=apps/web/Dockerfile`.
4. Chép biến môi trường của web. Lúc build cần: `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `LIVESCORE_API_KEY`,
   `LIVESCORE_API_SECRET`, `ODDS_API_KEY`/`ODDS_API_KEYS`. Lúc chạy cần thêm:
   `REVALIDATE_SECRET`, `WORKER_WEBHOOK_URL`, `TMA_BOT_TOKEN`, `CURATOR_BOT_TOKEN`,
   `ANTHROPIC_API_KEY` (chỉ những biến đang có trên Vercel).
5. Mở địa chỉ tạm Railway cấp, kiểm: `/`, `/du-doan` (có trận), `/sitemap.xml`, `/robots.txt`.
6. Gắn tên miền `www.banhbong.net` và `banhbong.net`, rồi đổi bản ghi DNS ở Cloudflare
   theo giá trị Railway đưa.
7. Cloudflare: bật proxy, thêm Cache Rule cho HTML theo `s-maxage` của máy chủ, không đệm
   `/admin*` và `/api/*`. Phải thử riêng điều hướng trong trang sau khi bật
   (yêu cầu RSC và HTML dùng chung địa chỉ).
8. Việc kéo theo: bỏ bước `vercel deploy` trong máy nạp dữ liệu PredictZ
   (`nap_repo.sh`).

**Nạp lại dữ liệu ngày ngay khi web sống.** Từ khi web trả 402, máy nạp `keo.py` (07:30) lỗi ở
bước đọc `/du-doan` nên tệp `data/du-doan-tuan.json` đứng ở trận ngày 12/12. Mở web mà chưa nạp
thì `/du-doan` không có trận sắp đá. Chạy tay `launchctl kickstart gui/$(id -u)/com.gwen.banhbong-predictz`
(việc này tự mở PR và tự gộp vào `main`, cần Peter gật) hoặc chờ lượt 07:30 kế tiếp.

Sau khi web mở lại (Railway hay Vercel) và đã nạp dữ liệu, chạy `node apps/web/scripts/kiem-sau-khi-mo.mjs`:
kiểm mọi URL trong sitemap (mã 200, noindex, canonical, link về `/du-doan`) rồi mới nộp lại
sitemap trong Search Console.

Đặt giới hạn chi tiêu (usage limit) trong Railway trước khi trỏ tên miền.

## Chi phí ước tính (chưa đo bằng dữ liệu thật)

Giá Hobby theo docs.railway.com/reference/pricing/plans, đọc ngày 14/12/2026:
5 USD/tháng kèm 5 USD dùng; RAM 10 USD/GB/tháng; CPU 20 USD/vCPU/tháng; băng thông ra 0,05 USD/GB.

Ước tính tiền dùng thêm cho web: khoảng 5 đến 20 USD/tháng (worker đang chạy cũng trừ vào phần 5 USD kèm gói). Phần dao động lớn nhất là băng thông
(54-83 nghìn lượt mỗi ngày hồi đầu tháng 12, phần lớn là bot). Đây không rẻ hơn Cloudflare
Workers; cái được là chạy nguyên trạng.

## Đã thử trên máy (14/12, không có khoá nên trang cần dữ liệu bị rỗng)

- `npm ci` và `npm run build` đạt trên nhánh của #517.
- `next start`: 12 địa chỉ chính trả 200; `/vi/...` và `?lang=` chuyển 301; `banhbong.net`
  chuyển 308 sang `www`; trang trả `s-maxage` đúng theo `revalidate`.
- RAM khoảng 200 MB lúc bật, 270-370 MB sau 600 lượt. CPU khoảng 1-2 ms mỗi lượt trúng đệm.
- Chưa thử: build Docker (máy này không có Docker), chạy khi đã xoá `.next/cache` như image,
  trang trận và bài viết có dữ liệu, ảnh chia sẻ, đăng nhập admin.
- Dockerfile build hai tầng để khoá không nằm lại trong image chạy thật. Tầng build và đệm
  build của Railway vẫn thấy giá trị ARG, nên chỉ để người có quyền dự án truy cập.

## Lưu ý

- Đệm ISR nằm trên đĩa của một máy, mất mỗi lần deploy và tự dựng lại. Chỉ chạy 1 bản.
- Muốn quay lại Vercel (khoá mở 8/1/2027): trỏ DNS về Vercel, tắt dịch vụ này.
