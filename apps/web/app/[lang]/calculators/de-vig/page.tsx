import type { Metadata } from "next";
import { OG_VERSION } from "@/lib/brand";
import Link from "next/link";
import { buildAlternates, getDict, resolveLang, withLang } from "@/lib/i18n";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { DeVigCalculator } from "./calculator";
import { NOINDEX_FOLLOW } from "@/lib/chi-muc";

export const revalidate = 86400;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const dict = getDict(lang);
  return {
    title: dict.calculators.deVig,
    description: dict.calculators.deVigDesc,
    alternates: buildAlternates("/calculators/de-vig", lang),
    robots: NOINDEX_FOLLOW,
    openGraph: {
      title: `${dict.calculators.deVig} | banhbong.net`,
      description: dict.calculators.deVigDesc,
      images: [{ url: `/api/og/guide?slug=de-vig&title=De-Vig%20Calculator&locale=${lang}&v=${OG_VERSION}`, width: 1200, height: 630 }],
    },
  };
}

export default async function DeVigPage({ params }: Props) {
  const lang = resolveLang((await params).lang);
  const dict = getDict(lang);

  return (
    <div className="mx-auto max-w-[700px] px-5 py-12">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: dict.calculators.title, url: "/calculators" },
          { name: dict.calculators.deVig, url: "/calculators/de-vig" },
        ]}
      />
      <h1 className="gradient-text font-display text-3xl font-bold">
        {dict.calculators.deVig}
      </h1>
      <p className="mt-2 text-muted">{dict.calculators.deVigDesc}</p>
      <div className="mt-6 overflow-hidden rounded-card border border-line">
        <img src="/images/guides/calc-de-vig.svg" alt={dict.calculators.deVig} width={800} height={400} className="w-full" loading="eager" />
      </div>
      <DeVigCalculator />
      <div className="mt-8 rounded-card border border-line bg-card p-5 text-center shadow-card">
        <Link
          href={withLang("/guides/how-de-vigging-works", lang)}
          className="text-sm font-medium text-brand hover:underline"
        >
          {dict.calculators.deVigCta} &rarr;
        </Link>
      </div>
    </div>
  );
}
