# Chạy web trên máy chủ thường (Railway...) bằng `next start`, không cần Vercel.
# Ngữ cảnh build là GỐC repo (web dùng packages/*, test tham chiếu apps/worker/src).
# Cách dùng: docs/chay-web-tren-railway.md. Không ảnh hưởng Vercel và worker.
FROM node:24-slim
WORKDIR /app
COPY . .
WORKDIR /app/apps/web
RUN npm ci

# Biến cần lúc build (trang dựng sẵn đọc dữ liệu). Railway tự truyền biến của dịch vụ vào ARG.
# Image phải để riêng tư vì giá trị ARG còn lại trong lịch sử image.
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG SUPABASE_SERVICE_ROLE_KEY
ARG LIVESCORE_API_KEY
ARG LIVESCORE_API_SECRET
ARG ODDS_API_KEY
ARG ODDS_API_KEYS
RUN npm run build

ENV NODE_ENV=production
CMD ["sh", "-c", "exec npx next start -H 0.0.0.0 -p ${PORT:-3000}"]
