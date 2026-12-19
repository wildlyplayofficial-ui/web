# Bản tĩnh tối thiểu (không cần Vercel, không cần Supabase)

Giữ trang chủ, 5 trang lịch 2027, "xem bóng đá ở đâu", "về chúng tôi", "chơi có trách nhiệm" trả 200.
Mọi địa chỉ khác trả 503 (lỗi tạm) thay vì 402. Theo tài liệu Google, 4xx làm URL bị gỡ khỏi chỉ mục;
5xx thì Google giảm đọc, URL đã có được giữ một thời gian rồi cũng bị bỏ nếu kéo dài.
https://developers.google.com/crawling/docs/troubleshooting/http-status-codes

Không có: dự đoán, blog, tin, trang trận, tỷ số trực tiếp, Google Analytics (bản build trên máy không có khoá).

## Dựng (trong `apps/web`, dùng mã nhánh #517)

`apps/web/.env.local` phải trỏ Supabase giả:

    NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54399
    NEXT_PUBLIC_SUPABASE_ANON_KEY=gia

Ba cửa sổ lệnh:

    node scripts/ban-toi-thieu/supabase-gia.mjs
    npm run build && npm run start -- -p 3917
    node scripts/ban-toi-thieu/chup.mjs http://localhost:3917 /tmp/ban-toi-thieu

## Đăng (cần Peter: đăng công khai + đổi DNS)

1. `npx wrangler pages deploy /tmp/ban-toi-thieu --project-name banhbong-tinh`
2. Ghi lại toàn bộ bản ghi DNS hiện tại, rồi gắn `www.banhbong.net` và `banhbong.net` vào project.
3. Trả về Vercel: gỡ tên miền khỏi Pages, đặt lại bản ghi cũ.
