import Link from "next/link";
import { chonBaiLienQuan } from "@/lib/bai-lien-quan";
import { blogVaoSitemap } from "@/lib/chi-muc";
import { getBlogs } from "@/lib/data";
import { withLang, type Lang } from "@/lib/i18n";
import { tieuDeBai } from "@/lib/tieu-de-bai";

/** Khối "Bài liên quan" cuối trang blog: chỉ dẫn tới bài còn trong sitemap. */
export async function BaiLienQuan({ slug, lang }: { slug: string; lang: Lang }) {
  const blogs = await getBlogs(lang);
  const ds = chonBaiLienQuan(blogs.filter((b) => blogVaoSitemap(b.slug)), slug);
  if (ds.length === 0) return null;
  return (
    <section aria-label="Bài liên quan" className="mt-6 rounded-card border border-line bg-card p-4 sm:p-5">
      <h2 className="font-display text-base font-bold sm:text-lg">Bài liên quan</h2>
      <ul className="mt-2 space-y-0.5">
        {ds.map((b) => (
          <li key={b.slug}>
            <Link href={withLang(`/blog/${b.slug}`, lang)} className="inline-flex min-h-11 items-center text-sm text-brand hover:underline">
              {tieuDeBai(b.title)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
