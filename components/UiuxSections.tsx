import { Link } from "@/i18n/navigation";
import { getUiuxCopy, uiuxPhases } from "@/lib/uiux";
import UiuxRoadList from "./UiuxRoadList";
import MotionReveal from "./MotionReveal";

// Abstract interface concepts, deliberately not attributed to real students.
export function UiuxPreview({ variant = 0 }: { variant?: number }) {
  return <div className={`ux-preview ux-preview-${variant}`} aria-hidden="true">
    <div className="ux-preview-grid" />
    <div className="ux-mock-window"><div className="ux-mock-toolbar"><i /><i /><i /><span /></div>
      <div className="ux-mock-body"><aside><b /><i /><i /><i /><i /></aside><div className="ux-mock-content"><div className="ux-mock-title" /><div className="ux-mock-line" /><div className="ux-mock-tiles"><span /><span /><span /></div><div className="ux-mock-chart"><i /><i /><i /><i /><i /><i /><i /></div><div className="ux-mock-line" /></div></div>
    </div>
    <div className="ux-mock-phone"><i /><div className="ux-phone-balance" /><div className="ux-phone-ring" /><span /><span /><b /></div>
    <span className="ux-floating-chip">↗</span>
  </div>;
}

export function UiuxGallery({ locale }: { locale: string }) {
  const t = getUiuxCopy(locale);
  return <section id="portfolio" className="course-container course-section ux-gallery" aria-labelledby="ux-gallery-title">
    <div className="ux-section-intro"><span className="ux-eyebrow">PORTFOLIO LAB</span><h2 id="ux-gallery-title" className="course-section-heading">{t.gallery}</h2><p>{t.galleryIntro}</p></div>
    <div className="ux-gallery-grid">{t.projects.map((project, index) => <article className="ux-project" key={project.title}>
      <UiuxPreview variant={index} /><div className="ux-project-copy"><span className="ux-eyebrow">{project.type}</span><h3>{project.title}</h3><p>{project.text}</p><span className="ux-sample">{t.sample}</span>
        <details><summary>{t.explore} <span aria-hidden="true">↗</span></summary><h4>{t.brief}</h4><p>{project.brief}</p><h4>{t.deliverable}</h4><p>{project.output}</p></details>
      </div></article>)}</div>
  </section>;
}

export function UiuxSyllabus({ locale }: { locale: string }) {
  const t = getUiuxCopy(locale);
  const total = (k: "lessons" | "hours") => uiuxPhases.slice(0, t.phases.length).reduce((s, p) => s + Number(p[k] || 0), 0);
  return <section id="syllabus" className="course-container course-section ux-road" aria-labelledby="syllabus-title">
    <div className="ux-road-head">
      <div className="ux-section-intro"><span className="ux-eyebrow">LEARNING ROADMAP</span><h2 id="syllabus-title" className="course-section-heading">{t.syllabus}</h2><p>{t.syllabusNote}</p></div>
      <dl className="ux-road-totals">
        <div><dt>{total("lessons")}</dt><dd>{t.lessons}</dd></div>
        <div><dt>{total("hours")}</dt><dd>{t.hours}</dd></div>
      </dl>
    </div>
    <nav className="ux-road-nav" aria-label={t.syllabus}>{t.phases.map((phase, i) => <a key={phase.title} href={`#ux-step-${i + 1}`}><span>0{i + 1}</span>{phase.title}</a>)}</nav>
    <UiuxRoadList steps={t.phases.map((phase, i) => <>
      <span className="ux-road-dot" aria-hidden="true">0{i + 1}</span>
      <article className="ux-road-card">
        <header><small>{t.week} {uiuxPhases[i].weeks}</small><h3>{phase.title}</h3></header>
        <p>{phase.text}</p>
        <div className="ux-road-chips"><span>{uiuxPhases[i].lessons} {t.lessons}</span><span>{uiuxPhases[i].hours} {t.hours}</span></div>
        <div className="ux-road-output"><strong>{t.project}</strong><p>{phase.output}</p></div>
      </article>
    </>)} />
  </section>;
}
export function UiuxFinal({ locale }: { locale: string }) {
  const t = getUiuxCopy(locale);
  return <section className="home-cta-section ux-final-cta" aria-labelledby="ux-final-title">
    <MotionReveal className="home-cta-card">
      <span className="home-cta-orbit home-cta-orbit-one" aria-hidden="true" />
      <span className="home-cta-orbit home-cta-orbit-two" aria-hidden="true" />
      <div className="home-cta-copy">
        <span className="home-cta-kicker">FINAL CASE STUDY</span>
        <h2 id="ux-final-title" className="section-title">{t.finalTitle}</h2>
        <p>{t.finalText}</p>
        <ol className="ux-final-steps">{t.finalItems.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ol>
      </div>
      <Link href="/contact" className="home-cta-button">
        {t.demo}
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Link>
    </MotionReveal>
  </section>;
}
export function UiuxPricing({ locale }: { locale: string }) {
  const t = getUiuxCopy(locale);
  return <section id="pricing" className="course-container course-section" aria-labelledby="ux-price-title"><div className="ux-price-panel"><div className="ux-section-intro"><span className="ux-eyebrow">NEXT STEP</span><h2 id="ux-price-title" className="course-section-heading">{t.pricing}</h2><p>{t.pricingIntro}</p></div><div className="ux-price-grid">{[[t.price,t.priceText],[t.payment,t.paymentText],[t.start,t.startText]].map(([label,text]) => <div key={label}><span>{label}</span><strong>{t.pending}</strong><p>{text}</p></div>)}</div><Link href="/contact" className="ux-primary-link">{t.ask} ↗</Link></div></section>;
}
