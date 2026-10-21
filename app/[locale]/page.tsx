import { use } from "react";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Future from "@/components/Future";
import Teachers from "@/components/Teachers";
import HomeSections from "@/components/HomeSections";
import Features from "@/components/Features";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL, SITE_NAME } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
const newsKeys = ["n1", "n2", "n3"] as const;
const courseKeys = ["c1", "c2", "c3", "c4", "c5", "c6"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "home");
}

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");
  const tm = useTranslations("meta");
  const org = {
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/${locale}`,
    description: tm("description"),
    telephone: "+994123100113",
    email: "info@containeracademy.az",
    address: { "@type": "PostalAddress", streetAddress: "Nizami 203B, AF Business", addressLocality: "Baku", addressCountry: "AZ" },
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "ItemList",
        name: t("courses.title"),
        itemListElement: courseKeys.map((k, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: t(`courses.${k}.title`),
            description: t(`courses.${k}.text`),
            inLanguage: locale,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />

      <Features />

      <Courses />
      <Future />
      <Teachers />
      <HomeSections />

      {/* Stats */}
      {/* <section className="mx-auto w-[90%] max-w-[1280px] pt-20">
        <div className="grid grid-cols-2 gap-6 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-4">
          {statKeys.map((k) => (
            <div key={k} className="text-center">
              <p className="text-4xl font-extrabold text-primary">{t(`stats.${k}.value`)}</p>
              <p className="mt-1 text-sm text-dark/70">{t(`stats.${k}.label`)}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* News */}
      <section id="news" className="mx-auto w-[90%] max-w-[1280px] scroll-mt-28 pt-20">
        <h2 className="section-title">{t("news.title")}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {newsKeys.map((k) => (
            <article key={k} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold text-primary">{t(`news.${k}.date`)}</p>
              <h3 className="mt-2 font-semibold">{t(`news.${k}.title`)}</h3>
              <p className="mt-2 text-sm text-dark/70">{t(`news.${k}.text`)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto w-[90%] max-w-[1280px] pt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-10 md:flex-row md:items-center">
          <div>
            <h2 className="section-title">{t("cta.title")}</h2>
            <p className="mt-2 text-dark/80">{t("cta.text")}</p>
          </div>
          <Link href="/contact" className="shrink-0 rounded-lg bg-primary-dark px-6 py-3 text-sm font-semibold text-white hover:bg-primary">
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </>
  );
}
