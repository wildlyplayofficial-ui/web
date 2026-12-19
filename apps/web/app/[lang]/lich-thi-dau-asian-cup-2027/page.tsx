import type { Metadata } from "next";
import Link from "next/link";
import { OG_VERSION } from "@/lib/brand";
import { buildAlternates, resolveLang, withLang } from "@/lib/i18n";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { HinhLich } from "@/components/trang-lich-2027";
import { hinhLich2027 } from "@/lib/lich-2027-hinh";
import { TRANG_LICH_2027 } from "@/lib/lich-2027-ds";
import { BANG_DAU, CAP_NHAT, HOI_DAP, LICH_SU_VIET_NAM, MOC_LICH, NGUON, SAN_DAU, TRAN_VIET_NAM } from "@/lib/asian-cup-2027";

export const revalidate = 3600;

const DUONG = "/lich-thi-dau-asian-cup-2027";
const TIEU_DE = "Lịch thi đấu Asian Cup 2027: ngày mới sau khi dời, bảng của Việt Nam";
const TUA = "Lịch thi đấu Asian Cup 2027, bảng Việt Nam";
const MO_TA =
  "Asian Cup 2027 dời sang 23/12/2027 – 21/1/2028 tại Saudi Arabia. Việt Nam ở bảng E cùng Hàn Quốc, UAE, Yemen. Ngày đá từng trận: chưa công bố.";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const h = hinhLich2027(DUONG);
  const og = `${h.src}?v=${OG_VERSION}`;
  return {
    title: TUA,
    description: MO_TA,
    alternates: buildAlternates(DUONG, lang),
    robots: { index: true, follow: true },
    openGraph: {
      locale: "vi_VN",
      title: `${TUA} | banhbong.net`,
      description: MO_TA,
      images: [{ url: og, width: h.width, height: h.height, alt: h.alt }],
    },
    twitter: { card: "summary_large_image", images: [og] },
  };
}

const H2 = "font-display text-xl font-bold";
const DOAN = "mt-3 text-[15px] leading-relaxed text-ink";
const KHUNG_BANG = "mt-4 overflow-x-auto rounded-card border border-line bg-card shadow-card";
const O_DAU = "px-3 py-2 font-medium";
const O = "px-3 py-2.5";

export default async function LichAsianCup2027({ params }: Props) {
  const lang = resolveLang((await params).lang);

  return (
    <div className="mx-auto max-w-[800px] px-5 pb-14">
      <BreadcrumbJsonLd
        items={[
          { name: "Trang chủ", url: withLang("/", lang) },
          { name: "Lịch thi đấu Asian Cup 2027", url: withLang(DUONG, lang) },
        ]}
      />

      <header className="py-8">
        <h1 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{TIEU_DE}</h1>
        <p className="mt-2 text-sm text-muted">{`Cập nhật ${CAP_NHAT}`}</p>
        <p className={DOAN}>
          Lịch thi đấu Asian Cup 2027 đã đổi: giải không còn đá vào tháng 1/2027. Ngày 3/11/2026, Liên đoàn Bóng đá châu Á (AFC) dời giải
          sang <strong>23/12/2027 – 21/1/2028</strong>, vẫn tổ chức tại Saudi Arabia. Đội tuyển Việt Nam ở bảng E
          cùng Hàn Quốc, UAE và Yemen. Ngày giờ từng trận theo lịch mới thì AFC chưa công bố; trang này sẽ
          điền ngay khi có.
        </p>
        <HinhLich duong={DUONG} />
      </header>

      <section aria-labelledby="lich-moi">
        <h2 id="lich-moi" className={H2}>23/12/2027 – 21/1/2028: lịch Asian Cup 2027 sau khi dời</h2>
        <p className={DOAN}>
          Giải kéo dài 30 ngày, bằng đúng độ dài lịch cũ (7/1 – 5/2/2027). AFC mới chốt ngày khai mạc và ngày
          chung kết, và lịch mới còn chờ FIFA phê duyệt. Các mốc ở giữa đang để trống.
        </p>
        <div className={KHUNG_BANG}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th scope="col" className={O_DAU}>Mốc</th>
                <th scope="col" className={O_DAU}>Lịch mới</th>
                <th scope="col" className={O_DAU}>Lịch cũ (đã bỏ)</th>
              </tr>
            </thead>
            <tbody>
              {MOC_LICH.map((m) => (
                <tr key={m.moc} className="border-b border-line last:border-0">
                  <th scope="row" className={`${O} text-left font-semibold`}>{m.moc}</th>
                  <td className={`${O} font-semibold`}>{m.lichMoi}</td>
                  <td className={`${O} text-muted line-through`}>{m.lichCu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={DOAN}>
          AFC giải thích việc dời giải là do tình hình bất ổn trong khu vực khiến đi lại và hậu cần gặp khó. Tên
          giải giữ nguyên là Asian Cup 2027 dù trận chung kết rơi vào tháng 1/2028.
        </p>
        <p className={DOAN}>
          Tiến độ phê duyệt: ngày 1/12/2026, Ủy ban Thi đấu cấp đội tuyển quốc gia của FIFA đã họp về lịch quốc
          tế 2027 – 2028. Theo Thanh Niên (2/12/2026), thời gian tổ chức Asian Cup 2027 và thời điểm câu lạc bộ trả
          cầu thủ cho đội tuyển dự kiến được trình Hội đồng FIFA xem xét, phê duyệt trong tháng 12/2026. Hội đồng
          FIFA đã họp tại Doha ngày 16/12/2026, nhưng thông cáo chính thức sau cuộc họp không nhắc đến Asian Cup
          2027. Chưa thấy công bố ngày trả cầu thủ.
        </p>
        <p className={DOAN}>
          Ảnh hưởng tới V-League 2026/27: lịch cũ cho các giải chuyên nghiệp nghỉ từ 26/12/2026 đến hết 11/2/2027
          để nhường chỗ cho Asian Cup. Giải dời nên VPF đã đổi lịch. Theo Báo Gia Lai (21/11/2026), lịch giai
          đoạn 2 đã được ban hành: V.League 1 kết thúc ngày 9/5/2027 thay vì 22/5/2027, Cúp Quốc gia kết thúc
          ngày 16/5/2027.
        </p>
      </section>

      <section aria-labelledby="viet-nam" className="mt-10">
        <h2 id="viet-nam" className={H2}>3 trận vòng bảng của Việt Nam: gặp UAE, Hàn Quốc, Yemen</h2>
        <p className={DOAN}>
          Việt Nam nằm ở bảng E theo kết quả bốc thăm ngày 9/5/2026. Ba cặp đấu đã rõ, còn ngày, giờ và sân
          theo lịch mới thì chưa có. Cột bên phải là lịch cũ, ghi lại để bạn khỏi nhầm khi gặp bài viết cũ.
        </p>
        <div className={KHUNG_BANG}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th scope="col" className={O_DAU}>Trận</th>
                <th scope="col" className={O_DAU}>Lịch mới</th>
                <th scope="col" className={O_DAU}>Lịch cũ, giờ Việt Nam (đã bỏ)</th>
              </tr>
            </thead>
            <tbody>
              {TRAN_VIET_NAM.map((t) => (
                <tr key={t.tran} className="border-b border-line last:border-0">
                  <th scope="row" className={`${O} text-left font-semibold`}>{t.tran}</th>
                  <td className={`${O} font-semibold`}>{t.lichMoi}</td>
                  <td className={`${O} text-muted line-through`}>{t.lichCu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={DOAN}>
          {"Tin và nhận định về đội tuyển trước giải nằm ở trang "}
          <Link href={withLang("/doi/vietnam", lang)} className="font-semibold text-brand hover:underline">
            đội tuyển Việt Nam
          </Link>
          {"."}
        </p>
      </section>

      <section aria-labelledby="lich-su" className="mt-10">
        <h2 id="lich-su" className={H2}>Việt Nam dự Asian Cup mấy lần: 2027 là lần thứ 4</h2>
        <p className={DOAN}>
          Đội tuyển Việt Nam đã dự 3 kỳ: 2007, 2019 và 2023. Asian Cup 2027 là lần thứ 4. Tính cả đội miền
          Nam Việt Nam dự 1956 và 1960 (cả hai lần đứng hạng 4) thì là lần thứ 6. Thành tích tốt nhất của đội
          tuyển Việt Nam là tứ kết, năm 2007 khi đồng đăng cai và năm 2019 tại UAE.
        </p>
        <div className={KHUNG_BANG}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th scope="col" className={O_DAU}>Năm</th>
                <th scope="col" className={O_DAU}>Đội</th>
                <th scope="col" className={O_DAU}>Nơi đăng cai</th>
                <th scope="col" className={O_DAU}>Kết quả</th>
              </tr>
            </thead>
            <tbody>
              {LICH_SU_VIET_NAM.map((k) => (
                <tr key={k.nam} className="border-b border-line last:border-0">
                  <th scope="row" className={`${O} text-left font-semibold`}>{k.nam}</th>
                  <td className={O}>{k.doi}</td>
                  <td className={O}>{k.noi}</td>
                  <td className={`${O} font-semibold`}>{k.ketQua}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="bang-dau" className="mt-10">
        <h2 id="bang-dau" className={H2}>24 đội chia 6 bảng: kết quả bốc thăm Asian Cup 2027</h2>
        <p className={DOAN}>
          Đông Nam Á có 4 đại diện: Việt Nam (bảng E), Singapore (bảng D), Thái Lan và Indonesia (cùng bảng F
          với Nhật Bản, Qatar).
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {BANG_DAU.map((b) => (
            <div key={b.bang} className={`rounded-card border bg-card p-4 ${b.bang === "E" ? "border-brand/50" : "border-line"}`}>
              <h3 className="font-display text-base font-bold">{`Bảng ${b.bang}`}</h3>
              <ul className="mt-2 space-y-1 text-[15px] text-ink">
                {b.doi.map((d) => (
                  <li key={d} className={d === "Việt Nam" ? "font-semibold text-brand" : undefined}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="the-thuc" className="mt-10">
        <h2 id="the-thuc" className={H2}>16 đội qua vòng bảng: thể thức thi đấu</h2>
        <p className={DOAN}>
          Mỗi bảng 4 đội đá vòng tròn một lượt, mỗi đội 3 trận. Hai đội đứng đầu mỗi bảng đi tiếp, cùng 4 đội
          xếp thứ ba có thành tích tốt nhất trong 6 bảng. Từ vòng 16 đội trở đi là loại trực tiếp.
        </p>
      </section>

      <section aria-labelledby="san-dau" className="mt-10">
        <h2 id="san-dau" className={H2}>8 sân ở 3 thành phố của Saudi Arabia</h2>
        <p className={DOAN}>
          Thông báo dời giải chỉ đổi thời gian, không nhắc tới việc đổi địa điểm. Saudi Arabia chậm hơn Việt Nam
          4 tiếng. Sân nào đá trận nào theo lịch mới: chưa công bố.
        </p>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink">
          {SAN_DAU.map((s) => (
            <li key={s.thanhPho}>
              <strong>{`${s.thanhPho} (${s.san.length} sân): `}</strong>
              {s.san.join(", ")}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hoi-dap" className="mt-10">
        <h2 id="hoi-dap" className={H2}>Câu hỏi thường gặp về lịch thi đấu Asian Cup 2027</h2>
        <div className="mt-4 space-y-2">
          {HOI_DAP.map((c, i) => (
            <details key={c.hoi} open={i === 0} className="group rounded-card border border-line bg-card">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[15px] font-semibold">{c.hoi}</h3>
                <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="border-t border-line px-4 py-3 text-[15px] leading-relaxed text-ink">{c.dap}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="nguon" className="mt-10">
        <h2 id="nguon" className="font-display text-base font-bold">Nguồn</h2>
        <ul className="mt-2 space-y-1 text-sm text-muted">
          {NGUON.map((n) => (
            <li key={n.url}>
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand hover:underline">
                {n.ten}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          {"Lịch thi đấu bóng đá 2027 khác: "}
          {TRANG_LICH_2027.filter((t) => t.duong !== DUONG).map((t, i) => (
            <span key={t.duong}>
              {i > 0 ? " · " : ""}
              <Link href={withLang(t.duong, lang)} className="font-semibold text-brand hover:underline">{t.ten}</Link>
            </span>
          ))}
        </p>
        <p className="mt-2 text-sm text-muted">
          {"Xem thêm: "}
          <Link href={withLang("/competitions", lang)} className="font-semibold text-brand hover:underline">
            bảng xếp hạng các giải
          </Link>
          {" · "}
          <Link href={withLang("/du-doan", lang)} className="font-semibold text-brand hover:underline">
            dự đoán bóng đá hôm nay
          </Link>
        </p>
      </section>
    </div>
  );
}
