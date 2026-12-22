import type { Metadata } from "next";
import { OG_VERSION } from "@/lib/brand";
import Link from "next/link";
import { buildAlternates, getDict, resolveLang, withLang } from "@/lib/i18n";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { KellyCalculator } from "./calculator";
import { NOINDEX_FOLLOW } from "@/lib/chi-muc";

export const revalidate = 86400;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const dict = getDict(lang);
  return {
    title: dict.calculators.kelly,
    description: dict.calculators.kellyDesc,
    alternates: buildAlternates("/calculators/kelly", lang),
    robots: NOINDEX_FOLLOW,
    openGraph: {
      title: `${dict.calculators.kelly} | banhbong.net`,
      description: dict.calculators.kellyDesc,
      images: [{ url: `/api/og/guide?slug=kelly&title=Kelly%20Criterion%20Calculator&locale=${lang}&v=${OG_VERSION}`, width: 1200, height: 630 }],
    },
  };
}

export default async function KellyPage({ params }: Props) {
  const lang = resolveLang((await params).lang);
  const dict = getDict(lang);

  return (
    <div className="mx-auto max-w-[700px] px-5 py-12">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: dict.calculators.title, url: "/calculators" },
          { name: dict.calculators.kelly, url: "/calculators/kelly" },
        ]}
      />
      <h1 className="gradient-text font-display text-3xl font-bold">
        {dict.calculators.kelly}
      </h1>
      <p className="mt-2 text-muted">{dict.calculators.kellyDesc}</p>
      <div className="mt-6 overflow-hidden rounded-card border border-line">
        <img src="/images/guides/calc-kelly.svg" alt={dict.calculators.kelly} width={800} height={400} className="w-full" loading="eager" />
      </div>
      <KellyCalculator />
      <div className="mt-8 rounded-card border border-line bg-card p-5 text-center shadow-card">
        <Link
          href={withLang("/guides/kelly-criterion-betting", lang)}
          className="text-sm font-medium text-brand hover:underline"
        >
          {dict.calculators.kellyCta} &rarr;
        </Link>
      </div>
    </div>
  );
}
