import type { ReactNode } from "react";
import { KhoiLinkDuDoan } from "@/components/khoi-link-du-doan";
import { resolveLang } from "@/lib/i18n";

/** Mọi trang công cụ tính đều có khối dẫn về trang dự đoán ở cuối. */
export default async function CalculatorsLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = resolveLang((await params).lang);
  return (
    <>
      {children}
      <div className="mx-auto max-w-[800px] px-5 pb-10">
        <KhoiLinkDuDoan chu="/calculators" lang={lang} />
      </div>
    </>
  );
}
