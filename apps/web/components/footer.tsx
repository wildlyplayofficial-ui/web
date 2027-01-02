"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDict, resolveLang, withLang } from "@/lib/i18n";
import { trackTgFollowClick } from "@/lib/analytics";
import { WORDMARK_A, WORDMARK_B } from "@/lib/brand";
import { BrandMark } from "./brand-mark";

type FooterLink = { href: string; label: string };

export function Footer() {
  const params = useParams<{ lang: string }>();
  const lang = resolveLang(params.lang);
  const dict = getDict(lang);

  // 14/11/2026 Peter: "không gỡ mà nên gom, để index toàn trang" — chân trang chia
  // nhóm, dẫn tới mọi mục công khai. Đây là đường link nội bộ duy nhất có trong HTML
  // máy chủ trả về (menu thả xuống ở đầu trang là client) nên Google bò theo đường này
  // (đo 30/8: /blog chỉ được thấy khi có ở chân trang). Peter 11/11 đã bỏ Bảng Dự Đoán,
  // Thành Tích, Minh Bạch, Học Hỏi khỏi chân trang — giữ nguyên. Hub đội ghi tay (khớp
  // TEAM_HUBS trong lib/teams.ts) để không kéo bảng logo vào bundle client.
  const groups: ReadonlyArray<{ title: string; links: ReadonlyArray<FooterLink>; them?: ReadonlyArray<FooterLink> }> = [
    {
      title: "Dự đoán",
      // 8/12 hội đồng: 13 link rối mắt → 4 link hiện, còn lại gập trong <details>.
      // Vẫn nằm sẵn trong HTML nên Google bò được (Peter 14/11: không gỡ, gom lại).
      links: [
        { href: "/du-doan", label: dict.nav.predictions },
        { href: "/ty-so-hom-nay", label: "Tỷ số hôm nay" },
        { href: "/ket-qua", label: dict.nav.results },
        { href: "/matches", label: dict.nav.matches },
      ],
      them: [
        { href: "/ty-so-ngay-mai", label: "Tỷ số ngày mai" },
        { href: "/keo-xien", label: dict.nav.parlay },
        { href: "/over-under-hom-nay", label: "Over/Under hôm nay" },
        { href: "/over-under-ngay-mai", label: "Over/Under ngày mai" },
        { href: "/ca-2-doi-ghi-ban-hom-nay", label: "Cả 2 đội ghi bàn" },
        { href: "/ca-2-doi-ghi-ban-ngay-mai", label: "Cả 2 đội ghi bàn ngày mai" },
        { href: "/ca-2-doi-ghi-ban-thang-hom-nay", label: "Cả 2 đội ghi bàn + thắng" },
        { href: "/chuoi-dang-chu-y", label: "Chuỗi đáng chú ý" },
        { href: "/doi-phong-do-tot-nhat", label: "Đội phong độ tốt nhất" },
      ],
    },
    {
      title: "Bài viết",
      links: [
        { href: "/news", label: dict.nav.news },
        { href: "/analysis", label: dict.nav.analysis },
        { href: "/blog", label: dict.nav.blog },
        { href: "/guides", label: dict.nav.guides },
      ],
    },
    {
      title: "Giải & đội",
      links: [
        { href: "/competitions", label: dict.nav.standings },
        { href: "/doi/man-united", label: "Manchester United" },
        { href: "/doi/arsenal", label: "Arsenal" },
        { href: "/doi/chelsea", label: "Chelsea" },
        { href: "/doi/man-city", label: "Manchester City" },
        { href: "/doi/vietnam", label: "Việt Nam" },
        { href: "/lich-thi-dau-bong-da-2027", label: "Lịch thi đấu bóng đá 2027" },
      ],
      // 13/12: trang chủ là trang duy nhất Google đã nhận → dẫn thẳng tới từng trang lịch 2027.
      them: [
        { href: "/lich-thi-dau-asian-cup-2027", label: "Lịch Asian Cup 2027" },
        { href: "/world-cup-nu-2027", label: "World Cup nữ 2027" },
        { href: "/sea-games-2027", label: "SEA Games 2027" },
        { href: "/chung-ket-c1-2027", label: "Chung kết C1 2027" },
      ],
    },
    {
      title: "Công cụ & dữ liệu",
      links: [
        { href: "/calculators", label: dict.nav.calculators },
        { href: "/stats", label: dict.nav.stats },
        { href: "/archive", label: dict.nav.archive },
      ],
    },
    {
      title: "Về banhbong",
      links: [
        { href: "/about", label: dict.nav.about },
        { href: "/tac-gia/pete-nguyen", label: "Tác giả" },
        { href: "/responsible-play", label: dict.nav.responsiblePlay },
      ],
    },
  ];

  const linkClass = "text-sm text-muted transition-colors hover:text-brand";

  return (
    <footer className="mt-16 border-t border-line py-12">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-8 px-5">
        <div className="text-center">
          <span className="inline-flex items-center justify-center gap-2 font-display text-xl font-bold">
            <BrandMark size={22} />
            <span>
              <span className="text-ink">{WORDMARK_A}</span>
              <span className="text-brand">{WORDMARK_B}</span>
            </span>
          </span>
          <p className="mt-2 text-sm text-muted">{dict.footerDisclaimer}</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">{g.title}</p>
              <ul className="flex flex-col gap-2">
                {g.links.map((link) => (
                  <li key={link.href}>
                    <Link href={withLang(link.href, lang)} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                {g.them && (
                  <li>
                    <details className="group">
                      <summary className={`${linkClass} cursor-pointer list-none text-brand [&::-webkit-details-marker]:hidden`}>
                        Thêm {g.them.length} mục <span className="inline-block transition-transform group-open:rotate-180">▾</span>
                      </summary>
                      <ul className="mt-2 flex flex-col gap-2">
                        {g.them.map((link) => (
                          <li key={link.href}>
                            <Link href={withLang(link.href, lang)} className={linkClass}>
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                )}
                {g.title === "Về banhbong" && (
                  <li>
                    <a
                      href="https://t.me/banhbongnet"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                      onClick={trackTgFollowClick}
                    >
                      Telegram
                    </a>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </nav>
        <div className="text-center">
          {/* Trang đệm có thể dựng trước giao thừa: cho phép máy khách ghi năm khác máy chủ. */}
          <p className="text-xs text-muted" suppressHydrationWarning>© {new Date().getFullYear()} banhbong.net. All rights reserved.</p>
          <p className="mt-2 text-xs text-muted">Football data provided by the <a href="https://www.football-data.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-muted">Football-Data.org API</a></p>
        </div>
      </div>
    </footer>
  );
}
