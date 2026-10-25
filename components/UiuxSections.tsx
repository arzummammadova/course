import { Link } from "@/i18n/navigation";
import { getUiuxCopy, uiuxPhases } from "@/lib/uiux";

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
  return <section id="syllabus" className="course-container course-section" aria-labelledby="syllabus-title">
    <div className="ux-section-intro"><span className="ux-eyebrow">LEARNING ROADMAP</span><h2 id="syllabus-title" className="course-section-heading">{t.syllabus}</h2><p>{t.syllabusNote}</p></div>
    <div className="ux-timeline">{t.phases.map((phase, i) => <details className="ux-phase" key={phase.title} open={i === 0}>
      <summary><span className="ux-phase-number">0{i + 1}</span><span><small>{t.week} {uiuxPhases[i].weeks}</small><h3>{phase.title}</h3></span><span className="ux-phase-plus" aria-hidden="true">+</span></summary>
      <div className="ux-phase-body"><div className="ux-phase-facts"><span>{uiuxPhases[i].lessons} {t.lessons}</span><span>{uiuxPhases[i].hours} {t.hours}</span><span>{t.sample}</span></div><p>{phase.text}</p><div className="ux-phase-output"><strong>{t.project}</strong><p>{phase.output}</p></div></div>
    </details>)}</div>
  </section>;
}

export function UiuxFinal({ locale }: { locale: string }) {
  const t = getUiuxCopy(locale);
  return <section className="course-container course-section" aria-labelledby="ux-final-title"><div className="ux-final"><div><span className="ux-eyebrow">FINAL CASE STUDY</span><h2 id="ux-final-title">{t.finalTitle}</h2><p>{t.finalText}</p><Link href="/contact">{t.demo} ↗</Link></div><ol>{t.finalItems.map((item, i) => <li key={item}><span>0{i+1}</span>{item}</li>)}</ol></div></section>;
}

export function UiuxPricing({ locale }: { locale: string }) {
  const t = getUiuxCopy(locale);
  return <section id="pricing" className="course-container course-section" aria-labelledby="ux-price-title"><div className="ux-price-panel"><div className="ux-section-intro"><span className="ux-eyebrow">NEXT STEP</span><h2 id="ux-price-title" className="course-section-heading">{t.pricing}</h2><p>{t.pricingIntro}</p></div><div className="ux-price-grid">{[[t.price,t.priceText],[t.payment,t.paymentText],[t.start,t.startText]].map(([label,text]) => <div key={label}><span>{label}</span><strong>{t.pending}</strong><p>{text}</p></div>)}</div><Link href="/contact" className="ux-primary-link">{t.ask} ↗</Link></div></section>;
}
