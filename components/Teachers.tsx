"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import "./Teachers.css";

const teachers = ["t1", "t2", "t3", "t4", "t5", "t6"] as const;

export default function Teachers() {
  const t = useTranslations("home.teachers");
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
        <div className="teachers-heading">
          <h2 id="teachers-title" className="section-title">{t("title")} <span>{t("accent")}</span></h2>
          <Link href="/contact" className="teachers-apply"><Image src="/images/course-orbits.svg" alt="" fill sizes="320px" /><span>{t("apply")}</span></Link>
        </div>
        <div className="teachers-toolbar">
          <p>{t("demo")}</p>
          <div className="teachers-controls">
            <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label={t("previous")} aria-controls="teachers-track"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
            <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label={t("next")} aria-controls="teachers-track"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
          </div>
        </div>
        <div id="teachers-track" ref={track} className="teachers-track" tabIndex={0} role="region" aria-label={t("list")}>
          {teachers.map((key, index) => <article className="teacher-card" key={key}>
            <div className="teacher-photo"><Image src={`/media/teacher-${index + 1}.jpg`} alt={t(`${key}.name`)} fill sizes="(max-width: 600px) 70vw, 300px" /></div>
            <h3>{t(`${key}.name`)}</h3>
            <p>{t(`${key}.role`)}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
