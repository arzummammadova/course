"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import "./Teachers.css";
import { motion, useReducedMotion } from "motion/react";

const teachers = ["t1", "t2", "t3", "t4", "t5", "t6"] as const;

export default function Teachers() {
  const t = useTranslations("home.teachers");
  const reduceMotion = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => setEdges({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    update();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => { element.removeEventListener("scroll", update); observer.disconnect(); };
  }, []);
  function move(direction: number) {
    const element = track.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <section className="teachers-section" aria-labelledby="teachers-title">
      <div className="teachers-inner">
        <motion.div className="teachers-heading" initial={reduceMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .6 }}>
          <h2 id="teachers-title" className="section-title">{t("title")} <span>{t("accent")}</span></h2>
          <Link href="/contact" className="teachers-apply"><Image src="/images/course-orbits.svg" alt="" fill sizes="320px" /><span>{t("apply")}</span></Link>
        </motion.div>
        <div className="teachers-toolbar">
          <p>{t("demo")}</p>
          <div className="teachers-controls">
            <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label={t("previous")} aria-controls="teachers-track"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
            <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label={t("next")} aria-controls="teachers-track"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
          </div>
        </div>
        <div id="teachers-track" ref={track} className="teachers-track" tabIndex={0} role="region" aria-label={t("list")}>
          {teachers.map((key, index) => <motion.article className="teacher-card" key={key} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5, delay: reduceMotion ? 0 : Math.min(index * .07, .28) }}>
            <div className="teacher-photo"><Image src={`/media/mentors/mentor-${index + 1}.jpg`} alt={t("photoAlt", { name: t(`${key}.name`) })} fill sizes="(max-width: 600px) 70vw, 300px" /></div>
            <h3>{t(`${key}.name`)}</h3>
            <p>{t(`${key}.role`)}</p>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}
