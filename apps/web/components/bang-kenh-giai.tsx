import { BANG_KENH, KIEM_NGAY } from "@/lib/kenh-phat-song";

/**
 * Bảng "giải nào xem kênh nào" trên /xem-bong-da-o-dau (30/11/2026). Dữ liệu tĩnh có nguồn,
 * nên trang vẫn trả lời được câu hỏi chính khi cơ sở dữ liệu không trả bài nào.
 */
export function BangKenhGiai() {
  return (
    <section aria-labelledby="kenh-theo-giai" className="pb-8">
      <h2 id="kenh-theo-giai" className="font-display text-xl font-bold">Giải nào xem kênh nào, mùa 2026/27</h2>
      <p className="mt-2 text-sm text-muted">
        Đơn vị phát tại Việt Nam, kiểm ngày {KIEM_NGAY}. Bản quyền và gói cước có thể đổi, nên xem lại trên ứng dụng trước khi mua gói.
      </p>
      <div className="mt-3 overflow-x-auto rounded-card border border-line">
        <table className="w-full text-sm">
          <thead className="bg-card text-left text-muted">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Giải</th>
              <th scope="col" className="px-4 py-2 font-semibold">Kênh, ứng dụng</th>
            </tr>
          </thead>
          <tbody>
            {BANG_KENH.map((k) => (
              <tr key={k.giai} className="border-t border-line align-top">
                <th scope="row" className="px-4 py-2 text-left font-semibold">{k.giai}</th>
                <td className="px-4 py-2">
                  <span className="font-semibold">{k.kenh}</span>
                  {k.ghiChu && <span className="block text-muted">{k.ghiChu}</span>}
                  <a href={k.nguon.url} target="_blank" rel="noopener noreferrer" className="block text-xs text-muted underline hover:text-brand">
                    Nguồn: {k.nguon.ten}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
