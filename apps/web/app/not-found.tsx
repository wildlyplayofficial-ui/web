import Link from "next/link";

const LINK_PHU = [
  { href: "/competitions", nhan: "Bảng xếp hạng" },
  { href: "/blog", nhan: "Blog bóng đá" },
  { href: "/", nhan: "Trang chủ" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[640px] px-5 py-24 text-center">
      <h1 className="font-display text-5xl font-bold text-ink">404</h1>
      <p className="mt-4 text-muted">Không tìm thấy trang này. Đường dẫn có thể đã đổi hoặc bài đã được gỡ.</p>
      <Link
        href="/du-doan"
        className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-display font-semibold text-bg transition-transform hover:-translate-y-0.5"
      >
        Dự đoán bóng đá hôm nay →
      </Link>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
        {LINK_PHU.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="font-semibold text-brand hover:underline">
              {l.nhan}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
