import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { DocThemTran } from "@/components/doc-them-tran";
import { DongTran } from "@/components/dong-tran";
import { TranBaO, TranHero, TranPhongDo } from "@/components/tran-chi-tiet";
import { tenKetQua, TranKetQua } from "@/components/tran-ket-qua";
import { TranLucLuong } from "@/components/tran-luc-luong";
import { TranNhanDinh } from "@/components/tran-nhan-dinh";
import { TranSoLieu } from "@/components/tran-so-lieu";
import { TranXg } from "@/components/tran-xg";
import { TranXgChuoi } from "@/components/tran-xg-chuoi";
import { metaLoc, TrangLoc } from "@/components/trang-du-doan-loc";
import { OG_VERSION, SITE_URL } from "@/lib/brand";
import { tranDuocIndex } from "@/lib/chi-muc";
import { chuyenGiaCua, duongDanChuyenGia, nguoiChuyenGia } from "@/lib/chuyen-gia";
import { jsonLd, suKienTran } from "@/lib/du-doan-schema";
import { ketQuaDuocIndex, timLuuTru } from "@/lib/du-doan-luu-tru";
import { taiDuDoan } from "@/lib/du-doan-tai";
import { getAnalysisArticleBySlug } from "@/lib/analysis-articles";
import { GIAI_TRANG } from "@/lib/du-doan-loc";
import { hubCuaGiai } from "@/lib/giai-hub";
import { cauTomTat, metaTran, tieuDeTran, timTran, tranLienQuan } from "@/lib/du-doan-tran";
import { capNhatTuan, dauVaoNhanDinh, soLieuTuan } from "@/lib/du-doan-tuan";
import { nhanDinhTran } from "@/lib/tran-nhan-dinh";
import { tenDoiViet } from "@/lib/ten-viet";
import { lucLuongCua } from "@/lib/luc-luong";
import { buildAlternates, getDict, resolveLang, withLang } from "@/lib/i18n";
import { ChuTy } from "@/components/ty-le";
import { ThanBaiMd } from "@/components/than-bai-md";

/**
 * Trang riêng một trận (thiết kế lại 10/11): /du-doan/{slug}. Trận nào trong bảng dự đoán
 * cũng có trang; chỉ trận qua `tranDuocIndex` mới mời Google lập chỉ mục + vào sitemap (bài tay:
 * giải lớn · đội tuyển · có Việt Nam; trận tệp tuần: đủ số liệu để có bài nhận định sinh từ số,
 * 15/11), còn lại noindex,follow. Trang sống chừng nào trận còn
 * trong dữ liệu (bài dự đoán hoặc tệp tuần); hết thì 404 — TRỪ trận 5 giải lớn + C1 đã đá: lấy từ kho
 * lưu trữ (lib/du-doan-luu-tru.ts) thành trang kết quả, không 404 (15/11).
 * ISR (15/11): force-static để lời gọi fetch no-store bên trong không kéo cả trang về dựng động;
 * trang dựng lần đầu khi có người vào rồi giữ 300 giây.
 */
export const dynamic = "force-static";
// Không dựng sẵn slug nào lúc build: trang dựng lần đầu khi có người vào rồi giữ theo revalidate.
export async function generateStaticParams() {
  return [];
}
export const revalidate = 300;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l, slug } = await params;
  // Trang theo ngày / theo giải (Peter 11/11) dùng chung route.
  const loc = await metaLoc(slug, resolveLang(l));
  if (loc) return loc;
  const lt = timLuuTru(slug);
  if (lt) {
    const ten = tenKetQua(lt);
    const tieuDe = `Kết quả ${ten.nha} ${lt.kq[0]}-${lt.kq[1]} ${ten.khach}, ${ten.giai}`;
    const moTa = `${ten.nha} ${lt.kq[0]}-${lt.kq[1]} ${ten.khach} (${ten.giai}, ${lt.ngay.split("-").reverse().join("/")}): tỷ số, số liệu trận đấu${lt.hl ? ", video highlight" : ""}.`;
    return {
      title: tieuDe,
      description: moTa,
      alternates: buildAlternates(`/du-doan/${slug}`, resolveLang(l)),
      ...(ketQuaDuocIndex(lt) ? {} : { robots: { index: false, follow: true } }),
      openGraph: { locale: "vi_VN", title: `${tieuDe} | banhbong.net`, description: moTa },
    };
  }
  const h = timTran((await taiDuDoan()).hang, slug);
  if (!h) return {};
  const { tieuDe, moTa } = metaTran(h);
  return {
    title: tieuDe,
    description: moTa,
    alternates: buildAlternates(`/du-doan/${slug}`, resolveLang(l)),
    ...(tranDuocIndex(h) ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      locale: "vi_VN",
      title: `${tieuDe} | banhbong.net`,
      description: moTa,
      images: [{ url: `/api/og/editorial?title=${encodeURIComponent(`${h.nha} vs ${h.khach}`)}&v=${OG_VERSION}`, width: 1200, height: 630 }],
    },
  };
}

const MANH = "inline-flex min-h-11 items-center hover:text-ink";

export default async function TrangTran({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = resolveLang(l);
  // Hôm nay chính là /du-doan; ai gõ /du-doan/hom-nay thì chuyển về đó thay vì 404 (Peter 11/11).
  if (slug === "hom-nay") permanentRedirect(withLang("/du-doan", lang));
  const loc = TrangLoc({ slug, lang });
  if (loc) return loc;
  const { muc, hang } = await taiDuDoan();
  const lt = timLuuTru(slug);
  if (lt) {
    const ten = tenKetQua(lt);
    return (
      <div className="mx-auto max-w-[1100px] px-3.5 py-2 sm:px-5 sm:py-6">
        <BreadcrumbJsonLd items={[{ name: "Trang chủ", url: "/" }, { name: "Dự đoán", url: "/du-doan" }, { name: `${ten.nha} vs ${ten.khach}`, url: `/du-doan/${slug}` }]} />
        <h1 className="font-display text-[22px] font-bold leading-tight sm:text-[30px]">Kết quả {ten.nha} vs {ten.khach}</h1>
        <TranKetQua t={lt} hang={hang} lang={lang} />
      </div>
    );
  }
  const h = timTran(hang, slug);
  if (!h) notFound();
  // Danh sách không mang thân bài: trận có bài thì lấy riêng bài đó.
  const bai = muc.some((m) => m.bai.slug === slug) ? await getAnalysisArticleBySlug(slug) : null;
  const lienQuan = tranLienQuan(hang, h);
  const soLieu = soLieuTuan(slug);
  const lucLuong = lucLuongCua(slug);
  const cap = `${h.nha} vs ${h.khach}`;
  const cg = chuyenGiaCua(h);
  // 15/11: trận tệp tuần không có bài tay thì viết bài nhận định từ số của chính trận đó.
  const dauVao = bai?.body ? null : dauVaoNhanDinh(h);
  const nhanDinh = dauVao ? nhanDinhTran(dauVao, tenDoiViet) : [];
  const { tieuDe, moTa } = metaTran(h);
  const ngaySua = bai?.body ? (bai.updated_at ?? bai.published_at) : capNhatTuan(slug);
  // Trận 5 giải lớn: tên giải trên đường dẫn trỏ về hub /competitions/{slug} (lịch, kết quả, BXH).
  const bxhGiai = GIAI_TRANG.find((g) => g.khop.test(h.giai))?.bxh;
  const hubGiai = bxhGiai && hubCuaGiai(bxhGiai) ? `/competitions/${bxhGiai}` : null;

  return (
    <div className="mx-auto max-w-[1100px] px-3.5 py-2 sm:px-5 sm:py-6">
      <BreadcrumbJsonLd
        items={[
          { name: "Trang chủ", url: "/" },
          { name: "Dự đoán", url: "/du-doan" },
          { name: cap, url: `/du-doan/${slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", ...suKienTran(h, SITE_URL, true), author: nguoiChuyenGia(cg, SITE_URL) }) }} />
      {/* Peter 14/11: trận có bài nhận định thì khai thêm Article (tác giả · ngày đăng · ngày sửa) cho Google và AI. */}
      {(bai?.body || (nhanDinh.length > 0 && tranDuocIndex(h))) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: tieuDe,
              description: moTa,
              url: `${SITE_URL}/du-doan/${slug}`,
              mainEntityOfPage: `${SITE_URL}/du-doan/${slug}`,
              image: `${SITE_URL}/api/og/editorial?title=${encodeURIComponent(cap)}&v=${OG_VERSION}`,
              // Trận tệp tuần không có ngày đăng thật → chỉ khai ngày sửa (lúc tỷ lệ được làm mới), không bịa ngày đăng.
              ...(bai?.body ? { datePublished: bai.published_at } : {}),
              ...(ngaySua ? { dateModified: ngaySua } : {}),
              inLanguage: "vi-VN",
              author: nguoiChuyenGia(cg, SITE_URL),
              publisher: { "@type": "Organization", name: "banhbong.net", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/icon-512x512.png` } },
            }),
          }}
        />
      )}
      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-muted">
        <Link href={withLang("/", lang)} className={MANH}>Trang chủ</Link>
        <span aria-hidden>›</span>
        <Link href={withLang("/du-doan", lang)} className={MANH}>Dự đoán</Link>
        <span aria-hidden>›</span>
        {hubGiai ? <Link href={withLang(hubGiai, lang)} className={MANH}>{h.giai}</Link> : <span>{h.giai}</span>}
        <span aria-hidden className="hidden sm:inline">›</span>
        <span className="hidden text-ink sm:inline">{cap}</span>
      </nav>
      <h1 className="font-display text-[22px] font-bold leading-tight sm:text-[30px]">{tieuDeTran(h)}</h1>
      {/* Peter 14/11: tên tác giả chỉ ghi 1 chỗ ở cuối trang; bài nằm ngay trang này thì nút nhảy xuống bài. */}
      <TranHero h={h} lang={lang} tacGia={null} linkBai={bai?.body ? "#nhan-dinh" : undefined} />
      <TranBaO h={h} lang={lang} />
      <p className="mt-4 text-[15px] leading-relaxed sm:text-base"><ChuTy text={cauTomTat(h, true)} /></p>
      <TranPhongDo h={h} lang={lang} />
      {lucLuong && <TranLucLuong l={lucLuong} nha={h.nha} khach={h.khach} />}
      {/* Peter 14/11 "thấy hơi dư": bỏ bảng 10 trận gộp (thẻ từng đội phía dưới đã có) và 3 thẻ
          Hai đội ghi bàn · Over/Under 2.5 · Tỷ số chính xác (đã có ở khung trên cùng). */}
      {/* Peter 14/11 "A. Bỏ đi": bỏ 4 thẻ kèo phụ. Peter 15/11 "A đi em": bỏ luôn hộp điểm tấn công/phòng ngự
          (thang 1-10 khó tin: Liverpool hạng 4 mà tấn công 2/10). */}
      {/* Peter 15/11: khung xG số FotMob 5 trận gần nhất + biểu đồ xG lên xuống 10 trận (top 5 giải). */}
      <TranXg slug={slug} nha={tenDoiViet(h.nha)} khach={tenDoiViet(h.khach)} logo={[h.logoNha, h.logoKhach]} />
      <TranXgChuoi slug={slug} nha={tenDoiViet(h.nha)} khach={tenDoiViet(h.khach)} />
      {soLieu && <TranSoLieu so={soLieu} logo={[h.logoNha, h.logoKhach]} />}
      {/* 14/11: trận có bài nhận định viết tay thì mang luôn thân bài — trang trận là bản chính
          (canonical), bản /analysis/{slug} trỏ canonical về đây. Trận tệp tuần không có bài. */}
      {bai?.body && (
        <article id="nhan-dinh" className="prose-md mt-8 scroll-mt-20 border-t border-line pt-6">
          <ThanBaiMd body={bai.body} />
        </article>
      )}
      {dauVao && <TranNhanDinh cap={cap} muc={nhanDinh} />}
      <p className="mt-6 border-t border-line pt-4 text-[14px] text-muted">
        Tác giả:{" "}
        <Link href={withLang(duongDanChuyenGia(cg), lang)} className="font-semibold text-ink hover:text-brand hover:underline">{cg.ten}</Link>
      </p>

      <DocThemTran h={h} lang={lang} />

      {lienQuan.ds.length > 0 && (
        <section className="mt-8">
          <h2 className="border-b border-line pb-2 font-display text-[19px] font-bold sm:text-[22px]">
            {lienQuan.cungNgay ? `Dự đoán ${h.giai} cùng ngày` : "Trận kế tiếp"}
          </h2>
          <ul>
            {lienQuan.ds.map((x) => (
              <li key={x.slug}>
                <DongTran h={x} lang={lang} hienGiai={!lienQuan.cungNgay} />
              </li>
            ))}
          </ul>
          <Link href={withLang("/du-doan", lang)} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:underline">
            {getDict(lang).duDoan.seeAll} →
          </Link>
        </section>
      )}
    </div>
  );
}
