import { use } from "react";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Future from "@/components/Future";
import Teachers from "@/components/Teachers";
import HomeSections from "@/components/HomeSections";
import Features from "@/components/Features";
import News from "@/components/News";
import Faq from "@/components/Faq";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL, SITE_NAME } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import MotionReveal from "@/components/MotionReveal";
import "@/components/HomeLiquid.css";
import { courses } from "@/lib/courses";
const courseKeys = courses.map(({ key }) => key);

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
    <div className="home-liquid">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />

      <Features />

      <Courses />
      <Future />
      <Teachers />
      <HomeSections />
      <Faq />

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

      <News />

      <section className="home-cta-section" aria-labelledby="home-cta-title">
        <MotionReveal className="home-cta-card">
          <span className="home-cta-orbit home-cta-orbit-one" aria-hidden="true" />
          <span className="home-cta-orbit home-cta-orbit-two" aria-hidden="true" />
          <div className="home-cta-copy">
            {/* <span className="home-cta-kicker">Container Academy</span> */}
            <h2 id="home-cta-title" className="section-title">{t("cta.title")}</h2>
            <p>{t("cta.text")}</p>
          </div>
          <Link href="/contact" className="home-cta-button">
            <span>{t("cta.button")}</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </MotionReveal>
      </section>
    </div>
  );
}
