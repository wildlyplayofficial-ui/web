import Link from "next/link";
import { DongTran } from "@/components/dong-tran";
import type { HangDuDoan } from "@/lib/du-doan-hang";
import { tranDuocIndex } from "@/lib/chi-muc";
import { hangGiai, soDoiLon, tranNoiBat } from "@/lib/du-doan-uu-tien";
import { DuDoanNoiBat } from "@/components/du-doan-noi-bat";
import { ngayThang, thuVN } from "@/lib/du-doan-tran";
import { getDict, withLang, type Lang } from "@/lib/i18n";

/** Số trận sắp đá hiện ở trang chủ; muốn xem hết thì sang /du-doan. */
const SO_TRAN = 8;

const LICH_2027 = [
  { duong: "/lich-thi-dau-bong-da-2027", ten: "Các giải bóng đá lớn năm 2027" },
  { duong: "/lich-thi-dau-asian-cup-2027", ten: "Lịch thi đấu Asian Cup 2027" },
  { duong: "/world-cup-nu-2027", ten: "World Cup nữ 2027" },
  { duong: "/sea-games-2027", ten: "SEA Games 2027" },
  { duong: "/chung-ket-c1-2027", ten: "Chung kết C1 2027" },
];

/** 8/12 (cùng luật /du-doan): giải lớn trước, trận có đội lớn trước, rồi trận được index, rồi giờ đá. */
const uuTien = (a: HangDuDoan, b: HangDuDoan) =>
  hangGiai(a.giai) - hangGiai(b.giai) || soDoiLon(b) - soDoiLon(a) || Number(tranDuocIndex(b)) - Number(tranDuocIndex(a)) || a.kickoffUtc.localeCompare(b.kickoffUtc);

/**
 * Khối đầu trang chủ (mẫu Peter duyệt 10/11): h1, dòng Chú Tám chọn, 8 trận sắp đá
 * gom theo ngày, MỘT nút sang /du-doan. Bấm trận nào ra trang dự đoán trận đó.
 */
export function KhoiDuDoanHomNay({
  rows,
  homNay,
  lang,
}: {
  rows: HangDuDoan[];
  /** Khoá ngày hôm nay theo giờ VN (YYYY-MM-DD). */
  homNay: string;
  lang: Lang;
}) {
  const t = getDict(lang).duDoan;
  // Xếp theo ngày rồi giờ; trận chưa ghép được giờ ("--:--") đứng cuối ngày của nó.
  // 19/11: chọn 8 trận Google được index trước (giải lớn, Việt Nam), thiếu mới lấy trận giải nhỏ;
  // chọn xong mới xếp lại theo ngày giờ để hiển thị.
  // 8/12 Peter "nhiều chữ qá, k có trận nổi bật": khối Trận nổi bật lên đầu, bảng dưới không lặp lại trận đó.
  // Chỉ lấy MỘT ngày (ngày gần nhất có trận giải lớn): thẻ nổi bật chỉ ghi giờ, trộn 2 ngày là đọc nhầm.
  const ngayNoiBat = [...new Set(rows.filter((r) => r.sapDa).map((r) => r.ngay))].sort()
    .find((n) => tranNoiBat(rows.filter((r) => r.sapDa && r.ngay === n)).length > 0);
  const noiBat = tranNoiBat(rows.filter((r) => r.sapDa && r.ngay === ngayNoiBat));
  const sapDa = rows
    .filter((r) => r.sapDa && !noiBat.includes(r))
    .sort(uuTien)
    .slice(0, SO_TRAN)
    // 8/12: trong mỗi ngày giải lớn đứng trước (C1 trước Hạng 2 Ấn Độ), cùng giải thì theo giờ.
    .sort((a, b) => a.ngay.localeCompare(b.ngay) || hangGiai(a.giai) - hangGiai(b.giai) || Number(a.gio === "--:--") - Number(b.gio === "--:--") || a.kickoffUtc.localeCompare(b.kickoffUtc));
  const ngays = [...new Set(sapDa.map((r) => r.ngay))];
  // Số thật cho đoạn giới thiệu (Peter 13/11: câu giới thiệu phải đủ cho SEO và GEO).
  const tatCa = rows.filter((r) => r.sapDa);
  // 19/11: câu giới thiệu kể giải có trận được index trước (giải lớn), không kể VĐQG Brazil/Ấn Độ lên đầu.
  const giai = [...new Set([...tatCa].sort(uuTien).map((r) => r.giai))];
  return (
    <section aria-label={t.title} className="pb-8 pt-4 sm:pt-6">
      <h1 className="font-display text-[21px] font-bold leading-tight sm:text-[28px]">{t.homeTitle}</h1>
      <p className="mt-1 text-sm text-muted sm:text-base">Tỷ số dự đoán mỗi ngày · giờ Việt Nam</p>
      <DuDoanNoiBat ds={noiBat} lang={lang} tyLe={false} doc />
      {/* 13/12: hết trận sắp đá (dữ liệu ngừng, đợt nghỉ) thì dẫn sang lịch 2027 thay vì khối trống. */}
      <h2 className="mt-4 font-display text-lg font-bold sm:mt-5 sm:text-xl">{tatCa.length > 0 ? t.upcoming : "Lịch thi đấu 2027"}</h2>
      {tatCa.length === 0 && (
        <ul className="mt-1 border-b border-line pb-3">
          {LICH_2027.map((l) => (
            <li key={l.duong}>
              <Link href={withLang(l.duong, lang)} className="inline-flex min-h-11 items-center text-brand hover:underline">{l.ten}</Link>
            </li>
          ))}
        </ul>
      )}
      {ngays.map((n) => (
        <div key={n}>
          <h3 className="border-b border-line px-0.5 pb-1.5 pt-3 text-xs font-semibold uppercase tracking-wide text-muted sm:pt-4 sm:text-[13px] lg:px-1.5">
            {n === homNay && `${t.today} · `}
            {thuVN(n)} {ngayThang(n)}
          </h3>
          <ul>
            {sapDa.filter((r) => r.ngay === n).map((h) => (
              <li key={h.slug}>
                <DongTran h={h} lang={lang} hienGiai tyLe={false} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link
        href={withLang("/du-doan", lang)}
        className="mx-auto mt-4 flex min-h-11 w-full items-center justify-center rounded-lg border border-brand px-5 py-2.5 text-center font-semibold text-brand transition-colors hover:bg-brand-dim sm:w-max"
      >
        <span className="sm:hidden">{t.seeAllShort} →</span>
        <span className="hidden sm:inline">{t.seeAll} →</span>
      </Link>
      <p className="mt-6 text-[13px] leading-relaxed text-muted sm:text-sm">
        banhbong.net{" "}
        <Link href={withLang("/du-doan", lang)} className="text-brand hover:underline">dự đoán tỷ số bóng đá</Link> mỗi ngày theo giờ Việt Nam.
        {tatCa.length > 0 && ` Hiện có ${tatCa.length} trận sắp đá ở ${giai.length} giải, gồm ${giai.slice(0, 3).join(", ")}.`} Mỗi trận có tỷ số dự đoán,
        kèm phong độ gần nhất khi có dữ liệu; tỷ số chốt trước giờ bóng lăn. Ngoài ra có{" "}
        <Link href={withLang("/keo-xien", lang)} className="text-brand hover:underline">kèo xiên hôm nay</Link>,{" "}
        <Link href={withLang("/matches", lang)} className="text-brand hover:underline">lịch thi đấu</Link> và{" "}
        <Link href={withLang("/competitions", lang)} className="text-brand hover:underline">bảng xếp hạng</Link> từng giải.
      </p>
    </section>
  );
}
