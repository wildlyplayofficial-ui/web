"use client";

import Link from "next/link";
import { duongHubGiai } from "@/lib/duong-hub-giai";
import { useState, type ReactNode } from "react";
import { DoiLogo } from "@/components/doi-logo";
import { DongTran } from "@/components/dong-tran";
import { ChuThichPhongDo, DauCotKeo } from "@/components/phong-do-dong";
import type { HangDuDoan } from "@/lib/du-doan-hang";
import { ngayTabDuDoan, ngayThang, thuVN, tieuDeH1 } from "@/lib/du-doan-tran";
import { duongDanNgay, GIAI_TRANG } from "@/lib/du-doan-loc";
import { getDict, withLang, type Lang } from "@/lib/i18n";
import { coGiaiGoc } from "@/lib/ten-viet";
import { DuDoanNoiBat } from "@/components/du-doan-noi-bat";
import { laGiaiLon, tranNoiBat, xepGiai } from "@/lib/du-doan-uu-tien";

/**
 * Bảng dự đoán theo ngày và theo giải (mẫu Peter duyệt 10/11): h1 theo ngày đang chọn,
 * dòng đếm, hàng nút ngày + ô chọn giải, rồi từng khối giải với dòng trận dùng chung
 * (components/dong-tran.tsx) — bấm trận nào ra trang riêng của trận đó.
 */

/** Cờ tròn đầu khối giải: theo tên giải, không đoán được thì logo đội nhà trận đầu. */
function coGiai(giai: string, dau: HangDuDoan): string | null {
  const g = giai.toLowerCase();
  const co = coGiaiGoc(giai);
  if (co) return co;
  if (/premier league|ngoại hạng anh|fa cup|^(efl )?championship$/.test(g)) return "https://flagcdn.com/w40/gb-eng.png";
  if (/v-league|vtv cup|casper|việt nam|vietnam|aff/.test(g)) return "https://flagcdn.com/w40/vn.png";
  if (/la liga|laliga/.test(g)) return "https://flagcdn.com/w40/es.png";
  if (/serie a/.test(g)) return "https://flagcdn.com/w40/it.png";
  if (/bundesliga/.test(g)) return "https://flagcdn.com/w40/de.png";
  if (/ligue 1/.test(g)) return "https://flagcdn.com/w40/fr.png";
  return dau.logoNha;
}

const NUT = "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-3.5 text-sm transition-[transform,color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

export function DuDoanPZ({
  rows,
  ngayCoTran,
  homNay,
  ngayChon,
  lang,
  sauMoDau,
  dongCapNhat,
}: {
  /** CHỈ dòng của ngày đang xem — lấy từ duLieuBang(), đừng đưa cả danh sách. */
  rows: HangDuDoan[];
  /** Các ngày có trận cho hàng nút (cũng từ duLieuBang()). */
  ngayCoTran: string[];
  /** Khoá ngày hôm nay giờ VN, dựng ở server. */
  homNay: string;
  /** Ngày trang này hiện (trang ngày /du-doan/ngay-mai, /du-doan/thu-bay…); bỏ trống = ngày đầu có trận. */
  ngayChon?: string;
  lang: Lang;
  /** Khối đặt dưới bảng trận (trang hub: danh sách nhận định chi tiết). */
  sauMoDau?: ReactNode;
  /** Dòng "Cập nhật: …" đặt cạnh dòng đếm trận dưới H1. */
  dongCapNhat?: ReactNode;
}) {
  const t = getDict(lang).duDoan;
  // Hôm nay → 5 ngày tới, CHỈ ngày có trận; hôm qua không hiện (Peter 11/11, xem /ket-qua).
  // Mỗi tab ngày là LINK riêng (Peter 11/11: Google phải thấy được trang từng ngày).
  const tab = ngayTabDuDoan(homNay, new Set(ngayCoTran));
  const ngay = ngayChon ?? tab.macDinh;
  const ngays = tab.ngays.includes(ngay) ? tab.ngays : [...tab.ngays, ngay].sort();
  const [giai, setGiai] = useState("");

  const trongNgay = rows.filter((r) => r.ngay === ngay).sort((a, b) => a.kickoffUtc.localeCompare(b.kickoffUtc));
  // Giải lớn (C1 + 5 giải) lên đầu, rồi cúp châu Âu, còn lại nhiều trận trước.
  const cacGiai = xepGiai([...new Set(trongNgay.map((r) => r.giai))], (g) => trongNgay.filter((r) => r.giai === g).length);
  const noiBat = tranNoiBat(trongNgay);
  const nhom = cacGiai.filter((g) => !giai || g === giai).map((g) => [g, trongNgay.filter((r) => r.giai === g)] as const);
  const nhan = (n: string) => `${n === homNay ? t.today : thuVN(n)} ${ngayThang(n)}`;

  return (
    <div className="px-3.5 sm:px-2.5">
      <h1 className="font-display text-xl font-bold leading-tight tracking-tight sm:text-[32px]">{ngayChon && duongDanNgay(ngayChon, homNay).endsWith("ngay-mai") ? `Dự đoán bóng đá ngày mai, ${thuVN(ngayChon)} ${ngayThang(ngayChon)}` : tieuDeH1(ngay)}</h1>
      <p className="mt-1 text-xs text-muted sm:mt-1.5 sm:text-[15px]">
        {trongNgay.length > 0 && `${trongNgay.length} ${t.matchesUnit} · ${cacGiai.length} giải · `}giờ Việt Nam<span className="hidden sm:inline"> · tỷ số chốt trước giờ bóng lăn</span>{dongCapNhat}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-3.5 sm:flex-nowrap sm:gap-2.5">
        {/* 1 hàng cuộn ngang; điện thoại: hàng ngày riêng, ô giải xuống dưới (hội đồng 8/12: nút ngày bị cắt mép). */}
        <div className="flex min-w-0 basis-full gap-2 sm:basis-auto sm:flex-1 overflow-x-auto [scrollbar-width:none]">
          {ngays.map((n) => (
            <Link
              key={n}
              href={withLang(duongDanNgay(n, homNay), lang)}
              aria-current={n === ngay ? "page" : undefined}
              className={`${NUT} ${n === ngay ? "border-brand bg-brand font-semibold text-[#04120a]" : "border-line bg-card text-muted hover:text-ink"}`}
            >
              {nhan(n)}
            </Link>
          ))}
        </div>
        {cacGiai.length > 0 && (
          <select
            aria-label="Chọn giải đấu"
            value={giai}
            onChange={(e) => setGiai(e.target.value)}
            className="h-11 w-full shrink-0 rounded-md border border-line bg-card px-2 text-[13px] text-ink sm:w-auto sm:text-sm sm:px-3 lg:ml-auto"
          >
            <option value="">Tất cả giải ({cacGiai.length})</option>
            {cacGiai.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        )}
      </div>

      <DuDoanNoiBat ds={noiBat} lang={lang} />

      {nhom.length > 0 && (
        <div className="pt-2 sm:pt-2.5">
          <ChuThichPhongDo />
        </div>
      )}
      {nhom.length === 0 ? (
        <div className="border-b border-line py-6 text-sm text-muted">
          <p>{t.empty}</p>
          <p className="mt-1 flex flex-wrap gap-x-4">
            <Link href={withLang("/ket-qua", lang)} className="inline-flex min-h-11 items-center text-brand hover:underline">Kết quả các trận đã đá</Link>
            <Link href={withLang("/lich-thi-dau-bong-da-2027", lang)} className="inline-flex min-h-11 items-center text-brand hover:underline">Lịch thi đấu bóng đá 2027</Link>
          </p>
        </div>
      ) : (
        nhom.map(([g, ds]) => (
          <section key={g} className="mt-3 overflow-hidden rounded-card border border-line bg-card/40">
            <div className={`flex items-center gap-2.5 border-b border-line px-3 py-2.5 ${laGiaiLon(g) ? "bg-brand/[.08] shadow-[inset_3px_0_var(--color-brand)]" : "bg-card"}`}>
              <span className="inline-block h-6 w-6 shrink-0 overflow-hidden rounded-full [&_img]:object-cover">
                <DoiLogo src={coGiai(g, ds[0])} ten={g} size={24} />
              </span>
              <h2 className="min-w-0 font-display text-[17px] font-bold leading-snug">Dự đoán {g}</h2>
              <span className="ml-auto shrink-0 rounded-full bg-line/50 px-2 py-0.5 text-xs text-muted">{ds.length} {t.matchesUnit}</span>
            </div>
            <div className="px-2 lg:px-3">
              <DauCotKeo />
              <ul>
                {ds.map((h) => (
                  <li key={h.slug}>
                    <DongTran h={h} lang={lang} phongDo />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))
      )}
      {sauMoDau}
      <nav aria-label="Dự đoán theo giải" className="mt-6 flex gap-2 overflow-x-auto whitespace-nowrap text-sm [scrollbar-width:none]">
        {GIAI_TRANG.map((g) => (
          <Link key={g.slug} href={withLang(duongHubGiai(g.slug, `/du-doan/${g.slug}`), lang)} className="inline-flex min-h-9 items-center rounded-full bg-brand/10 px-3.5 font-medium text-brand transition-colors hover:bg-brand/20">
            {g.ten}
          </Link>
        ))}
      </nav>
    </div>
  );
}
