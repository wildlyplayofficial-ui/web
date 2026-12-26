import Link from "next/link";
import { TRAN_VIET_NAM } from "@/lib/asian-cup-2027";
import { withLang, type Lang } from "@/lib/i18n";
import { FIFA_DAYS_2027 } from "@/lib/lich-thi-dau-bong-da-2027";

/**
 * Khối bài về tuyển Việt Nam cho hub /doi/vietnam (8/12). Hub trước chỉ có thẻ tin gắn nhãn `vietnam`,
 * mà nhãn đó gắn nhầm vào tin Ngoại hạng Anh / lịch giờ Việt Nam. Các bài dưới đây đều nằm trong sitemap,
 * số liệu lấy từ mô tả của từng bài, đã cộng thêm 4 trận FIFA ASEAN Cup 2026 (26/9 đến 5/10).
 */
type Bai = { slug: string; ten: string; tom: string };

export const BAI_TUYEN_VIET_NAM: { nhom: string; bai: Bai[] }[] = [
  {
    nhom: "Lịch sử đối đầu",
    bai: [
      { slug: "viet-nam-thai-lan-doi-dau", ten: "Việt Nam - Thái Lan", tom: "62 trận: 26 thắng, 13 hòa, 23 thua. Gần nhất thua 0-2 ngày 29/9/2026." },
      { slug: "viet-nam-indonesia-doi-dau", ten: "Việt Nam - Indonesia", tom: "51 trận. Từ 1991 chia đều 11 thắng, 11 hòa, 11 thua." },
      { slug: "viet-nam-malaysia-doi-dau", ten: "Việt Nam - Malaysia", tom: "28 trận: thắng 19, hòa 3, thua 6, ghi 44 bàn." },
      { slug: "viet-nam-singapore-doi-dau", ten: "Việt Nam - Singapore", tom: "24 trận: thắng 10, hòa 10, thua 4. Lần thua cuối là năm 1998." },
      { slug: "viet-nam-philippines-doi-dau", ten: "Việt Nam - Philippines", tom: "20 trận: 16 thắng, 2 hòa, 2 thua, cả hai trận thua ở AFF Cup." },
      { slug: "viet-nam-han-quoc-doi-dau", ten: "Việt Nam - Hàn Quốc", tom: "7 trận: thắng 1, thua 6. Trận thắng duy nhất 1-0 ở Muscat 2003." },
      { slug: "viet-nam-pakistan-doi-dau", ten: "Việt Nam - Pakistan", tom: "Gặp lần đầu ngày 2/10/2026 tại Jakarta, Việt Nam thắng 4-2." },
      { slug: "kyrgyzstan-manh-co-nao", ten: "Kyrgyzstan mạnh cỡ nào?", tom: "Hạng 104 FIFA, từng thắng Việt Nam 2-1, có vé Asian Cup 2027." },
    ],
  },
  {
    nhom: "Thành tích và số liệu",
    bai: [
      { slug: "thanh-tich-cao-nhat-cua-tuyen-viet-nam", ten: "Thành tích cao nhất của tuyển Việt Nam", tom: "4 lần vô địch AFF Cup, tứ kết Asian Cup 2007 và 2019." },
      { slug: "doi-nao-vo-dich-aff-cup-nhieu-nhat", ten: "Đội nào vô địch AFF Cup nhiều nhất?", tom: "Thái Lan 7 lần, Việt Nam và Singapore 4 lần. Đủ 16 kỳ chung kết." },
      { slug: "cau-thu-khoac-ao-tuyen-viet-nam-nhieu-nhat", ten: "Cầu thủ khoác áo tuyển nhiều nhất", tom: "Quang Hải 88 trận, vượt Lê Công Vinh 83 trận. Top 10 số trận và ghi bàn." },
    ],
  },
  {
    nhom: "Asian Cup 2027",
    bai: [
      { slug: "xem-asian-cup-2027-o-dau-tv360", ten: "Xem Asian Cup 2027 ở đâu?", tom: "VTV và TV360 phát trực tiếp. Việt Nam chung bảng E với Hàn Quốc, UAE, Yemen." },
    ],
  },
];

export const SO_BAI_TUYEN_VIET_NAM = BAI_TUYEN_VIET_NAM.reduce((n, g) => n + g.bai.length, 0);

export function BaiTuyenVietNam({ lang }: { lang: Lang }) {
  if (lang !== "vi") return null;
  return (
    <section className="mb-8 rounded-card border border-line bg-card p-5" aria-labelledby="bai-tuyen-viet-nam">
      <h2 id="bai-tuyen-viet-nam" className="font-display text-lg font-bold">Hồ sơ tuyển Việt Nam</h2>
      {BAI_TUYEN_VIET_NAM.map((g) => (
        <div key={g.nhom} className="mt-4">
          <h3 className="text-sm font-bold text-muted">{g.nhom}</h3>
          <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
            {g.bai.map((b) => (
              <li key={b.slug}>
                <Link href={withLang(`/blog/${b.slug}`, lang)} prefetch={false} className="font-semibold text-ink hover:text-brand hover:underline">
                  {b.ten}
                </Link>
                <span className="text-muted">: {b.tom}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-4 text-sm">
        <Link href={withLang("/lich-thi-dau-asian-cup-2027", lang)} className="font-semibold text-brand hover:underline">Lịch Asian Cup 2027</Link>
        <span className="text-muted"> · </span>
        <Link href={withLang("/du-doan", lang)} className="font-semibold text-brand hover:underline">Dự đoán bóng đá hôm nay</Link>
      </p>
    </section>
  );
}

/** Lịch 2027 của tuyển: chỉ ghi mốc đã công bố, ngày giờ từng trận chưa có thì nói chưa có. */
export function LichTuyenVietNam({ lang }: { lang: Lang }) {
  if (lang !== "vi") return null;
  return (
    <section className="mb-8 rounded-card border border-line bg-card p-5" aria-labelledby="lich-tuyen-viet-nam">
      <h2 id="lich-tuyen-viet-nam" className="font-display text-lg font-bold">Lịch tuyển Việt Nam 2027</h2>
      <h3 className="mt-4 text-sm font-bold text-muted">FIFA Days (các đợt đá quốc tế)</h3>
      <p className="mt-2 text-sm leading-relaxed">
        {`Theo lịch của FIFA cho đội tuyển nam, năm 2027 có ${FIFA_DAYS_2027.length} đợt: ${FIFA_DAYS_2027.map(([dot]) => dot).join(", ")}. Đối thủ của Việt Nam trong từng đợt chưa được ghi ở trang này.`}
      </p>
      <h3 className="mt-4 text-sm font-bold text-muted">Asian Cup 2027, bảng E</h3>
      <p className="mt-2 text-sm leading-relaxed">
        Giải dời sang 23/12/2027 – 21/1/2028, lịch mới còn chờ FIFA phê duyệt. Ngày giờ từng trận chưa công bố.
      </p>
      <ul className="mt-2 list-disc pl-5 text-sm">
        {TRAN_VIET_NAM.map((t) => (
          <li key={t.tran}>{t.tran}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <Link href={withLang("/lich-thi-dau-bong-da-2027", lang)} className="font-semibold text-brand hover:underline">Lịch bóng đá 2027</Link>
      </p>
    </section>
  );
}
