import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/brand";
import { jsonLd, suKienTran } from "@/lib/du-doan-schema";
import type { GiaiTrang } from "@/lib/du-doan-loc";
import { ngayThang, thuVN } from "@/lib/du-doan-tran";
import { tomTatGiai } from "@/lib/du-doan-loc";
import { bangTheoNgay, faqGiai } from "@/lib/du-doan-tong-quan";
import type { HubTheoTuoi, NgayDuDoan } from "@/lib/giai-hub";
import { gioiThieuGiai } from "@/lib/gioi-thieu-giai";
import { withLang, type Lang } from "@/lib/i18n";
import { KhoiLinkDuDoan } from "@/components/khoi-link-du-doan";
import { duongTipGiai } from "@/lib/tip-giai";
import type { AnalysisListItem } from "@/lib/types";
import { LogoLoi } from "@/components/logo-loi";
import { BaiMoi } from "./bai-moi";
import { DuDoanTheoNgay } from "./du-doan-ngay";
import { FaqHub, type CauHoiHub } from "./faq";
import { KetQuaVong } from "./ket-qua";
import { Khoi } from "./khoi";
import { LucLuong } from "./luc-luong";
import { PhanTichRieng } from "./phan-tich-rieng";
import { ThongKeCauThu } from "./thong-ke";

export interface DauBang {
  nhat: { ten: string; diem: number };
  nhi: { ten: string; diem: number };
  /** null khi các đội đá số trận lệch nhau (đá bù, đá trước) — khi đó không nêu số vòng. */
  vong: number | null;
  /** Bảng có tab sân nhà / sân khách (Cúp C1 không có). */
  coSan: boolean;
}

interface Props {
  lang: Lang;
  compName: string;
  mua: string;
  giai: GiaiTrang;
  data: HubTheoTuoi;
  ngay: NgayDuDoan[];
  /** Bảng xếp hạng đầy đủ (LeagueTable + tab sân nhà/khách) dựng sẵn ở trang. */
  bang: ReactNode;
  dauBang: DauBang | null;
  /** Tên đội trong BXH — để khớp tên ngắn của tệp dự đoán ("Man City") ra logo. */
  tenBang: string[];
  bai: AnalysisListItem[];
  trangTru: AnalysisListItem[];
  /** 16/11 gộp trang giải: khối phong độ + thông số xG (trước ở /form/{giai}, /thong-so/{giai}). */
  soLieuDoi?: ReactNode;
}

const LINK_KHAC = "inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 text-sm font-semibold transition-colors hover:border-brand hover:text-brand";

function cauDauBang(compName: string, mua: string, d: DauBang): string {
  const cach = d.nhat.diem - d.nhi.diem;
  const dau = cach === 0
    ? `${d.nhat.ten} và ${d.nhi.ten} cùng có ${d.nhat.diem} điểm ở hai vị trí đầu bảng`
    : `${d.nhat.ten} đang dẫn đầu ${compName} với ${d.nhat.diem} điểm, hơn ${d.nhi.ten} ${cach} điểm`;
  const moc = d.vong === null ? "hiện tại (các đội đá chưa đều số trận)" : `cập nhật sau vòng ${d.vong}`;
  return `Bảng xếp hạng ${compName} mùa ${mua} ${moc}: ${dau}. Bảng dưới có đủ các đội${d.coSan ? ", xem riêng thành tích sân nhà và sân khách" : ""}.`;
}

function cauHoi({ compName, mua, data, ngay, dauBang }: Props): CauHoiHub[] {
  const ds: CauHoiHub[] = [];
  if (dauBang) {
    const cach = dauBang.nhat.diem - dauBang.nhi.diem;
    const moc = dauBang.vong === null ? "Hiện tại" : `Sau ${dauBang.vong} vòng`;
    ds.push({
      hoi: `Ai đang dẫn đầu ${compName} ${mua}?`,
      dap: cach === 0
        ? `${moc}, ${dauBang.nhat.ten} và ${dauBang.nhi.ten} cùng có ${dauBang.nhat.diem} điểm ở hai vị trí đầu bảng xếp hạng.`
        : `${moc}, ${dauBang.nhat.ten} dẫn đầu với ${dauBang.nhat.diem} điểm, hơn ${dauBang.nhi.ten} ${cach} điểm.`,
    });
  }
  if (ngay.length > 0 && data.vongToi) {
    const dau = ngay[0];
    const cuoi = ngay[ngay.length - 1];
    const soTran = ngay.reduce((n, d) => n + d.ds.length, 0);
    const tu = `${thuVN(dau.ngay)} ${ngayThang(dau.ngay)}`;
    const den = `${thuVN(cuoi.ngay)} ${ngayThang(cuoi.ngay)}`;
    ds.push({
      hoi: `Vòng ${data.vongToi} ${compName} đá ngày nào?`,
      dap: `${dau === cuoi ? `Ngày ${tu}` : `Từ ${tu} đến ${den}`} (giờ Việt Nam). Trận đầu tiên: ${dau.ds[0].nha} vs ${dau.ds[0].khach} lúc ${dau.ds[0].gio}. Trang đang có dự đoán tỷ số cho ${soTran} trận.`,
    });
  }
  ds.push(...faqGiai(ngay.flatMap((d) => d.ds), compName));
  const vua = data.top.ban[0];
  if (vua) {
    ds.push({
      hoi: `Ai đang dẫn đầu danh sách ghi bàn ${compName}?`,
      dap: `${vua.ten} (${vua.doi}) với ${vua.gt} bàn${data.vongXong ? ` sau vòng ${data.vongXong}` : ""}.`,
    });
  }
  return ds;
}

export function HubGiai(p: Props) {
  const { lang, compName, mua, giai, data, ngay, bang, bai, trangTru } = p;
  const soVang = data.vang.reduce((n, d) => n + d.ds.length, 0);
  const tran = ngay.flatMap((d) => d.ds);
  const hoiDap = cauHoi(p);
  const gt = gioiThieuGiai(giai.slug, compName);
  // 18/11: câu số liệu thật (số trận, khoảng ngày, chia thắng/hòa/thua) đứng TRƯỚC đoạn giới thiệu chung.
  const tomTat = tomTatGiai(tran, compName);
  const theoNgay = bangTheoNgay(tran);
  const suKien = tran.length > 0 && {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Lịch thi đấu và dự đoán ${compName} vòng ${data.vongToi ?? ""}`.trim(),
    itemListElement: tran.map((h, i) => ({ "@type": "ListItem", position: i + 1, item: suKienTran(h, SITE_URL, true) })),
  };
  return (
    <div className="mx-auto max-w-[860px] px-4 pb-12 sm:px-5">
      <LogoLoi />
      <header className="pt-6 pb-4">
        <h1 className="font-display text-[26px] font-bold leading-tight sm:text-3xl">{`Lịch thi đấu, kết quả, dự đoán ${compName} ${mua}`}</h1>
        <p className="mt-2 text-sm text-muted">
          {[`Mùa ${mua}`, data.vongXong && !data.ngayChot ? `cập nhật sau vòng ${data.vongXong}` : null, data.ngayChot ? `số liệu cầu thủ chốt ngày ${data.ngayChot}` : null, "giờ Việt Nam"].filter(Boolean).join(" · ")}
        </p>
        {/* Peter 15/11 "cái này để lên trên / kiểu 2 option khác cho user chọn". */}
        <nav aria-label={`Dự đoán khác ${compName}`} className="mt-4 flex flex-wrap items-center gap-2">
          <span className="w-full text-sm text-muted sm:w-auto">Dự đoán khác:</span>
          <Link href={withLang(duongTipGiai("tai-xiu", giai), lang)} className={LINK_KHAC}>
            Over/Under 2.5
          </Link>
          <Link href={withLang(duongTipGiai("hai-doi-ghi-ban", giai), lang)} className={LINK_KHAC}>
            Cả 2 đội ghi bàn
          </Link>
        </nav>
      </header>

      {/* Peter 15/11: 1 cột, BXH → thống kê cầu thủ → kết quả vòng. */}
      <div className="space-y-10">
        {/* Peter 5/12 "quan trọng dự đoán lên": khối dự đoán đứng đầu. */}
        <Khoi id="du-doan" tieuDe={`Lịch thi đấu & dự đoán vòng ${data.vongToi ?? ""}`.trim()}>
          <DuDoanTheoNgay
            ngay={ngay}
            lang={lang}
            nl={{ ungVien: [...p.tenBang, ...data.ketQua.flatMap((k) => [k.nha, k.khach]), ...data.vang.map((v) => v.doi), ...Object.keys(data.logo ?? {})], du: data.logo }}
          />
        </Khoi>
        {theoNgay.length > 0 && (
          <Khoi id="lich-tom-tat" tieuDe={`Lịch ${compName} sắp tới theo ngày`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{`Số trận ${compName} theo ngày`}</caption>
                <thead className="text-muted">
                  <tr><th className="py-1.5 pr-3 font-semibold">Ngày</th><th className="py-1.5 pr-3 font-semibold">Số trận</th><th className="py-1.5 font-semibold">Trận đá đầu tiên (giờ VN)</th></tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {theoNgay.map((d) => (
                    <tr key={d.ngay}>
                      <td className="py-1.5 pr-3">{d.nhan}</td>
                      <td className="py-1.5 pr-3 tabular-nums">{d.so}</td>
                      <td className="py-1.5">
                        <Link href={withLang(`/du-doan/${d.dau.slug}`, lang)} className="text-brand hover:underline">{d.dau.nha} vs {d.dau.khach}</Link> · {d.dau.gio}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Khoi>
        )}
        {/* Peter 15/11: câu hỏi nhiều người tìm, kiểu "Who Is Top Of The Premier League?" của PredictZ. */}
        <Khoi id="bang-xep-hang" tieuDe={gt.hoiDauBang(mua)}>
          {p.dauBang && (
            <p className="mb-3 text-[15px] leading-relaxed text-ink">{cauDauBang(compName, mua, p.dauBang)}</p>
          )}
          {bang}
        </Khoi>
        {/* Peter 15/11 "khỏi ghi nguồn chỗ fantasy giùm cái dư qá": bỏ dòng nguồn. */}
        <Khoi id="thong-ke" tieuDe={`Thống kê cầu thủ ${compName}`} phu={data.vongXong ? `Sau vòng ${data.vongXong}` : undefined}>
          <ThongKeCauThu top={data.top} logo={data.logo} />
        </Khoi>
        {p.soLieuDoi}
        {data.ketQua.length > 0 && (
          <Khoi id="ket-qua" tieuDe={data.kqTuKho ? `Kết quả ${compName} mới nhất` : `Kết quả ${compName} vòng ${data.vongXong}`}>
            <KetQuaVong ds={data.ketQua} logo={data.logo} />
          </Khoi>
        )}
        {data.vang.length > 0 && (
          <Khoi
            id="luc-luong"
            tieuDe={data.coTreoGio ? "Lực lượng: chấn thương & treo giò" : "Chấn thương"}
            phu={data.ngayChot
              ? `Danh sách chốt ngày ${data.ngayChot}: ${soVang} cầu thủ`
              : `${soVang} cầu thủ có thể vắng${data.vongToi ? ` ở vòng ${data.vongToi}` : ""}`}
          >
            <LucLuong data={data} />
          </Khoi>
        )}
        {/* Peter 15/11 "bỏ lịch fantasy ra đi": gỡ khối Lịch khó/dễ (độ khó FPL). */}
        {(bai.length > 0 || trangTru.length > 0) && (
          <Khoi id="bai-moi" tieuDe={`Bài mới về ${compName}`}>
            <BaiMoi bai={bai} trangTru={trangTru} lang={lang} />
          </Khoi>
        )}
      </div>

      {/* Peter 5/12 "nhiều chữ quá, để dưới": giới thiệu + phân tích viết tay xuống cuối, dữ liệu lên trước. */}
      {/* Peter 5/12 "uk": gập khối chữ dài, bấm mới mở; chữ vẫn nằm trong HTML cho Google đọc. */}
      <details className="group mt-10 rounded-card border border-line bg-card">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 font-semibold [&::-webkit-details-marker]:hidden">
          {`Xem giới thiệu & phân tích ${compName}`}
          <span aria-hidden className="text-muted transition-transform group-open:rotate-180">▾</span>
        </summary>
      <div className="space-y-10 px-4 pb-5 pt-2">
        <section aria-label={`Giới thiệu ${compName}`}>
          {/* Peter 15/11: đoạn giới thiệu cho SEO/GEO kiểu PredictZ, chỉ ghi điều mình làm thật. */}
          {tomTat && <p className="text-[15px] font-medium leading-relaxed text-ink">{tomTat}</p>}
          <p className="mt-3 text-[15px] leading-relaxed text-ink">
            {gt.mo(mua, data.vongToi ?? null, tran.length)}
          </p>
        </section>
        <PhanTichRieng slug={giai.bxh ?? ""} />
      </div>
      </details>

      {hoiDap.length > 0 && (
        <div className="mt-10">
          <Khoi id="hoi-dap" tieuDe={`Câu hỏi thường gặp về ${compName}`}>
            <FaqHub ds={hoiDap} />
          </Khoi>
        </div>
      )}
      {/* 5/12: trang giải không có trận sắp tới thì thân trang mất hết link về /du-doan. */}
      <KhoiLinkDuDoan chu="/competitions" lang={lang} />
      {suKien && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(suKien) }} />}
    </div>
  );
}
