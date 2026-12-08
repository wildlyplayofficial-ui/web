import Link from "next/link";
import { withLang, type Lang } from "@/lib/i18n";

/** Dải link điều hướng nhỏ trên trang chủ (8/12): GSC báo trang chủ thiếu <a> tới các mục chính.
 *  Server component, link thường (không onClick), nằm NGOÀI khối gập "Xem thêm". */
const MUC: { href: string; ten: string }[] = [
  { href: "/du-doan", ten: "Dự đoán" },
  { href: "/competitions/premier-league", ten: "Ngoại hạng Anh" },
  { href: "/competitions/la-liga", ten: "La Liga" },
  { href: "/competitions/bundesliga", ten: "Bundesliga" },
  { href: "/competitions/serie-a", ten: "Serie A" },
  { href: "/competitions/ligue-1", ten: "Ligue 1" },
  { href: "/competitions/champions-league", ten: "Champions League" },
  { href: "/doi/vietnam", ten: "Đội tuyển Việt Nam" },
  { href: "/xem-bong-da-o-dau", ten: "Xem bóng đá ở đâu" },
  { href: "/blog", ten: "Blog" },
];

export function DieuHuongTrangChu({ lang }: { lang: Lang }) {
  return (
    <nav aria-label="Mục chính" className="pb-8">
      <ul className="flex flex-wrap gap-2">
        {MUC.map((m) => (
          <li key={m.href}>
            <Link
              href={withLang(m.href, lang)}
              className="inline-block rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-line-hover hover:bg-card-hover"
            >
              {m.ten}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
