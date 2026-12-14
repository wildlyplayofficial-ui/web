# Chạy web trên máy chủ thường (Railway...) bằng `next start`, không cần Vercel.
# Ngữ cảnh build là GỐC repo (web dùng packages/*, test tham chiếu apps/worker/src).
# Cách dùng: docs/chay-web-tren-railway.md. Không ảnh hưởng Vercel và worker.
#
# Hai tầng: khoá chỉ có mặt ở tầng build. Image chạy thật không mang ARG trong lịch sử,
# khoá lúc chạy lấy từ biến môi trường của dịch vụ.
FROM node:24-slim AS build
WORKDIR /app
COPY . .
WORKDIR /app/apps/web
RUN npm ci

# Biến cần lúc build (trang dựng sẵn đọc dữ liệu). Railway tự truyền biến của dịch vụ vào ARG.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG SUPABASE_SERVICE_ROLE_KEY
ARG LIVESCORE_API_KEY
ARG LIVESCORE_API_SECRET
ARG ODDS_API_KEY
ARG ODDS_API_KEYS
# Xoá .next/cache ngay trong cùng bước: đệm fetch lưu cả địa chỉ gọi LiveScore có kèm khoá.
RUN npm run build && rm -r .next/cache

FROM node:24-slim
COPY --from=build --chown=node:node /app /app
WORKDIR /app/apps/web
USER node
ENV NODE_ENV=production
CMD ["sh", "-c", "exec npx next start -H 0.0.0.0 -p ${PORT:-3000}"]
