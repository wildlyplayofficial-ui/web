// Supabase giả để build khi Supabase thật bị khoá: mọi truy vấn trả rỗng.
// Chỉ nghe trên máy này, cổng 54399.
import http from "node:http";

http
  .createServer((req, res) => {
    const motDong = (req.headers.accept ?? "").includes("vnd.pgrst.object");
    res.writeHead(motDong ? 406 : 200, { "content-type": "application/json", "content-range": "*/0" });
    res.end(motDong ? '{"code":"PGRST116","message":"0 rows","details":"The result contains 0 rows"}' : "[]");
  })
  .listen(54399, "127.0.0.1");
