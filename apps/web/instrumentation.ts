export async function register() {
  // Chỉ máy chủ `next start` trên Railway; build, dev, Vercel và test không chạy.
  if (process.env.NEXT_RUNTIME !== "nodejs" || !process.env.RAILWAY_ENVIRONMENT_NAME) return;
  const { henGiuNong } = await import("./lib/giu-nong");
  henGiuNong(`http://127.0.0.1:${process.env.PORT || 3000}`);
}
