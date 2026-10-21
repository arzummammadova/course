"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import "./Faq.css";

const questions = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"] as const;

export default function Faq() {
  const t = useTranslations("faq");
  const [openQuestion, setOpenQuestion] = useState(1);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();

  if (pathname === "/faq") return null;

  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <Image className="faq-orbit faq-orbit-left" src="/images/faq/left-orbits.svg" alt="" width={143} height={445} />
      <Image className="faq-orbit faq-orbit-right" src="/images/faq/right-orbits.svg" alt="" width={119} height={395} />
      <motion.div className="faq-panel" initial={reduceMotion ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .65 }}>
        <motion.div className="faq-intro" initial={reduceMotion ? false : { opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: .1 }}>
          <h2 id="faq-title" className="section-title">{t("title")}</h2>
          <p>{t("text")}</p>
          <Link href="/contact">{t("apply")}</Link>
        </motion.div>
        <div className="faq-list">
          {questions.map((key, index) => (
            <details key={key} open={openQuestion === index}>
              <summary onClick={(event) => {
                event.preventDefault();
                setOpenQuestion((current) => current === index ? -1 : index);
              }}>
                <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{t(`${key}.question`)}</span>
                <Link className="faq-toggle" href="/faq" aria-label={t("openPage")} onClick={(event) => event.stopPropagation()} />
              </summary>
              <p>{t(`${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
