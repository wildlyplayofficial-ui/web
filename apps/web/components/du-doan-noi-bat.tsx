import Link from "next/link";
import { DoiLogo } from "@/components/doi-logo";
import type { HangDuDoan } from "@/lib/du-doan-hang";
import { withLang, type Lang } from "@/lib/i18n";

/**
 * Khối "Trận nổi bật" đầu bảng /du-doan: trận giải lớn trong ngày, logo to + tỷ số dự đoán.
 * Điện thoại: hàng cuộn ngang bám mép (snap). Máy tính: trận đầu chiếm cả hàng, các trận còn lại chia ba cột.
 * Không dùng hook → server component. Mỗi thẻ là link sang trang riêng của trận.
 */

function chuKetQua(h: HangDuDoan): string {
  if (!h.du) return "";
  const [a, b] = h.du;
  return a === b ? "Hòa" : a > b ? "Chủ nhà thắng" : "Khách thắng";  // tên đội đã ở hai bên; ghi tên thì bị cắt "Bayern Munich th..."
}

/** Số cột (trên 6) mỗi thẻ phụ chiếm ở máy tính: 1 thẻ = 6, 2 thẻ = 3, 3 thẻ = 2. */
const CHIEM = ["lg:col-span-6", "lg:col-span-6", "lg:col-span-3", "lg:col-span-2"];

function The({ h, lang, dau, phu, tyLe, doc }: { h: HangDuDoan; lang: Lang; dau: boolean; phu: number; tyLe: boolean; doc: boolean }) {
  const chieu = h.du ? (h.du[0] > h.du[1] ? 0 : h.du[0] === h.du[1] ? 1 : 2) : null;
  const co = dau ? "h-9 w-9 sm:h-16 sm:w-16 lg:h-20 lg:w-20" : "h-9 w-9 sm:h-12 sm:w-12 lg:h-14 lg:w-14";
  const doi = (ten: string, logo: string | null) => (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center sm:gap-2">
      <span className="flex items-center justify-center rounded-full bg-white/[.06] p-1.5 ring-1 ring-white/10 sm:p-2">
        <DoiLogo src={logo} ten={ten} lop={`${co} [&:not(img)]:text-lg`} />
      </span>
      <span className={`line-clamp-2 w-full font-display font-semibold leading-tight text-white ${dau ? "text-[15px] lg:text-lg" : "text-sm"}`}>{ten}</span>
    </div>
  );
  return (
    <Link
      href={withLang(`/du-doan/${h.slug}`, lang)}
      rel={h.coBai ? undefined : "nofollow"}
      className={`group relative block ${doc ? "w-full" : "w-[78%] shrink-0 snap-start sm:w-[60%]"} rounded-card border border-white/10 bg-[#0b1d33]/70 p-2.5 sm:p-4 backdrop-blur-sm transition-[transform,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#22c55e]/60 active:scale-[0.985] lg:w-auto ${dau ? "lg:col-span-6 lg:px-8 lg:py-5" : CHIEM[phu]}`}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="truncate font-semibold uppercase tracking-wide text-[#4ade80]">{h.giai}</span>
        <span className="shrink-0 tabular-nums text-slate-300">{h.gio}</span>
      </div>
      <div className={`mt-2 flex items-start justify-between gap-2 sm:mt-3 ${dau ? "lg:mx-auto lg:max-w-[720px] lg:gap-6" : ""}`}>
        {doi(h.nha, h.logoNha)}
        <div className="flex shrink-0 flex-col items-center pt-1">
          <span className="hidden text-[10px] font-semibold uppercase leading-none tracking-wider text-slate-400 sm:block">Dự đoán</span>
          <span className={`mt-1 rounded-lg bg-[#22c55e]/15 sm:mt-1.5 px-3 py-0.5 font-display font-bold tabular-nums text-[#4ade80] ring-1 ring-[#22c55e]/40 ${dau ? "text-2xl sm:text-3xl lg:px-5 lg:text-5xl" : "text-2xl"}`}>
            {h.du ? `${h.du[0]}-${h.du[1]}` : "?"}
          </span>
          <span className="mt-1.5 hidden max-w-[110px] truncate text-xs text-slate-300 sm:block">{chuKetQua(h)}</span>
        </div>
        {doi(h.khach, h.logoKhach)}
      </div>
      {tyLe && h.mot && (
        <div className={`mt-4 hidden grid-cols-3 gap-1.5 text-center text-xs sm:grid tabular-nums ${dau ? "lg:mx-auto lg:max-w-[420px]" : ""}`} aria-label={`Tỷ lệ 1·X·2: ${h.mot.join(" · ")}`}>
          {h.mot.map((x, i) => (
            <span key={i} className={`rounded-md border py-1 ${i === chieu ? "border-white/20 bg-white/10 font-semibold text-white" : "border-transparent bg-white/[.04] text-slate-400"}`}>
              {x.toFixed(2)}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}

/** tyLe=false: không hiện ô 1·X·2. doc=true: điện thoại xếp dọc thay vì cuộn ngang (trang chủ, hội đồng 8/12). */
export function DuDoanNoiBat({ ds, lang, tyLe = true, doc = false }: { ds: HangDuDoan[]; lang: Lang; tyLe?: boolean; doc?: boolean }) {
  if (ds.length === 0) return null;
  return (
    <section
      aria-labelledby="tran-noi-bat"
      className="relative mt-3 overflow-hidden sm:mt-4 rounded-card border border-white/10 bg-[linear-gradient(135deg,#0a1830_0%,#0b2740_55%,#0b3a2e_100%)] px-3.5 py-3 sm:px-5 sm:py-5"
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#22c55e]/20 blur-3xl" />
      <div className="relative flex items-baseline justify-between gap-3">
        <h2 id="tran-noi-bat" className="font-display text-lg font-bold text-white sm:text-2xl">Trận nổi bật</h2>
        <span className="hidden text-xs text-slate-300 sm:inline">Giải lớn trong ngày</span>
      </div>
      <div className={doc ? "relative mt-2 flex flex-col gap-2.5 lg:grid lg:grid-cols-6 lg:gap-3" : "relative -mx-3.5 mt-2 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-1 [scrollbar-width:none] sm:-mx-5 sm:px-5 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0"}>
        {ds.map((h, i) => (
          <The key={h.slug} h={h} lang={lang} dau={i === 0} phu={ds.length - 1} tyLe={tyLe} doc={doc} />
        ))}
      </div>
    </section>
  );
}
