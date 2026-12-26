import Link from "next/link";
import { DINH_CHINH_BLOG } from "@/lib/blog-dinh-chinh";
import { withLang, type Lang } from "@/lib/i18n";

/** Khung đính chính đầu bài, dùng chung cho /blog và /analysis. Slug không có trong danh sách thì không hiện gì. */
export function KhoiDinhChinh({ slug, lang, className = "" }: { slug: string; lang: Lang; className?: string }) {
  const dinhChinh = DINH_CHINH_BLOG[slug];
  if (!dinhChinh) return null;
  return (
    <aside className={`rounded-card border border-brand/50 bg-card p-4 text-[15px] leading-relaxed text-ink ${className}`}>
      <p>{dinhChinh.chu}</p>
      <Link href={withLang(dinhChinh.href, lang)} className="mt-1 inline-block font-semibold text-brand hover:underline">
        {dinhChinh.nhanLink} &rarr;
      </Link>
    </aside>
  );
}
