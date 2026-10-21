"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import "./Faq.css";

const questions = ["q1", "q2", "q3", "q4"] as const;

export default function Faq() {
  const t = useTranslations("faq");
  const [openQuestion, setOpenQuestion] = useState(1);

  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <Image className="faq-orbit faq-orbit-left" src="/images/faq/left-orbits.svg" alt="" width={143} height={445} />
      <Image className="faq-orbit faq-orbit-right" src="/images/faq/right-orbits.svg" alt="" width={119} height={395} />
      <div className="faq-panel">
        <div className="faq-intro">
          <h2 id="faq-title" className="section-title">{t("title")}</h2>
          <p>{t("text")}</p>
          <Link href="/contact">{t("apply")}</Link>
        </div>
        <div className="faq-list">
          {questions.map((key, index) => (
            <details key={key} open={openQuestion === index}>
              <summary onClick={(event) => {
                event.preventDefault();
                setOpenQuestion((current) => current === index ? -1 : index);
              }}>
                <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{t(`${key}.question`)}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{t(`${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
