import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import "./faq.css";

const questions = ["q1", "q2", "q3", "q4"] as const;

export default function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("faq");

  return (
    <main className="faq-page">
      <div className="faq-page-inner">
        <div className="faq-page-heading">
          <span>Container Academy</span>
          <h1 className="section-title">{t("pageTitle")}</h1>
          <p>{t("pageText")}</p>
        </div>
        <div className="faq-page-list">
          {questions.map((key, index) => (
            <article key={key}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h2>{t(`${key}.question`)}</h2><p>{t(`${key}.answer`)}</p></div>
            </article>
          ))}
        </div>
        <div className="faq-page-contact">
          <div><h2>{t("contactTitle")}</h2><p>{t("contactText")}</p></div>
          <Link href="/contact">{t("apply")}</Link>
        </div>
      </div>
    </main>
  );
}
