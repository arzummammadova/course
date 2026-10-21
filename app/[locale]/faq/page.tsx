import { use } from "react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { faqKeys } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import "./faq.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "faq", "/faq");
}

export default function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("faq");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqKeys.map((k) => ({
      "@type": "Question",
      name: t(`${k}.question`),
      acceptedAnswer: { "@type": "Answer", text: t(`${k}.answer`) },
    })),
  };

  return (
    <div className="faq-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="faq-page-inner">
        <div className="faq-page-heading">
          <span>Container Academy</span>
          <h1 className="section-title">{t("title")}</h1>
          <p>{t("pageText")}</p>
        </div>
        <div className="faq-page-list">
          {faqKeys.map((key, index) => (
            <details key={key} open={index === 0}>
              <summary>
                <span className="faq-page-number">{String(index + 1).padStart(2, "0")}</span>
                <h2>{t(`${key}.question`)}</h2>
                <span className="faq-page-toggle" aria-hidden="true" />
              </summary>
              <p>{t(`${key}.answer`)}</p>
            </details>
          ))}
        </div>
        <div className="faq-page-contact">
          <div><h2>{t("contactTitle")}</h2><p>{t("contactText")}</p></div>
          <Link href="/contact">{t("apply")}</Link>
        </div>
      </div>
    </div>
  );
}
