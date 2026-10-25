import { use } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FiCheckCircle, FiClock, FiMonitor, FiBarChart2, FiCalendar, FiAward, FiBriefcase, FiChevronDown, FiUser } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { courses, getCourse } from "@/lib/courses";
import { SITE_URL, SITE_NAME, localeAlternates } from "@/lib/seo";
import HomeApplyForm from "@/components/HomeApplyForm";
import CourseVisual from "@/components/CourseVisual";
import MotionReveal from "@/components/MotionReveal";
import { UiuxPreview, UiuxSyllabus, UiuxFinal, UiuxPricing } from "@/components/UiuxSections";
import ToolLogo from "@/components/ToolLogo";
import { getUiuxCopy } from "@/lib/uiux";
import "./course.css";
import "@/components/Faq.css";
import "./uiux.css";
import "@/components/HomeSections.css";
import "./course-liquid.css";

type Params = Promise<{ locale: string; slug: string }>;

const audienceKeys = ["a1", "a2", "a3"] as const;
const outcomeKeys = ["o1", "o2", "o3", "o4", "o5"] as const;
const moduleKeys = ["m1", "m2", "m3", "m4", "m5"] as const;
const faqKeys = ["q1", "q2", "q3"] as const;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => courses.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  const t = await getTranslations({ locale });
  const title = t(`home.courses.${course.key}.title`);
  const description = t(`coursePages.${slug}.intro`);
  const path = `/courses/${slug}`;
  return {
    title,
    description,
    alternates: localeAlternates(locale, path),
    openGraph: { type: "website", siteName: SITE_NAME, title: `${title} | ${SITE_NAME}`, description, url: `/${locale}${path}` },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description },
  };
}

const container = "course-container";

export default function CoursePage({ params }: { params: Params }) {
  const { locale, slug } = use(params);
  const course = getCourse(slug);
  if (!course) notFound();
  setRequestLocale(locale);
  const t = useTranslations();
  const d = useTranslations("courseDetail");
  const p = (k: string) => t(`coursePages.${slug}.${k}`);
  const title = t(`home.courses.${course.key}.title`);
  const duration = t(`home.courses.${course.key}.duration`);
  const tools = p("tools").split(",").map((s) => s.trim());
  const mentorName = t(`home.teachers.${course.mentor}.name`);
  const isUiux = slug === "ui-ux-design";
  const ux = getUiuxCopy(locale);

  const facts = [
    { Icon: FiClock, label: d("facts.duration"), value: duration },
    { Icon: FiMonitor, label: d("facts.format"), value: d("facts.formatValue") },
    { Icon: FiBarChart2, label: d("facts.level"), value: d("facts.levelValue") },
    { Icon: FiCalendar, label: d("facts.schedule"), value: d("facts.scheduleValue") },
  ];

  const url = `${SITE_URL}/${locale}/courses/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: title,
        description: p("intro"),
        url,
        inLanguage: locale,
        provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL },
        teaches: outcomeKeys.map((k) => p(`outcomes.${k}`)),
        syllabusSections: moduleKeys.map((k) => ({ "@type": "Syllabus", name: p(`modules.${k}.title`), description: p(`modules.${k}.text`) })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: d("home"), item: `${SITE_URL}/${locale}` },
          { "@type": "ListItem", position: 2, name: d("courses"), item: `${SITE_URL}/${locale}#courses` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  const h2 = "course-section-heading";

  return (
    <article className={`course-page course-liquid${isUiux ? " course-uiux" : ""}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label={d("breadcrumb")} className={`${container} course-breadcrumb`}>
        <ol>
          <li><Link href="/">{d("home")}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/#courses">{d("courses")}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <section className={container}>
        <div className="course-hero">
          <MotionReveal className="course-hero-copy" direction="left">
            <span className="course-hero-kicker">{isUiux ? ux.tagline : "Container Academy"}</span>
            <h1>{title}</h1>
            <p>{p("intro")}</p>
            <div className="course-hero-actions">
              <a href="#apply">{d("apply")}</a>
              <Link href="/contact">{d("consult")}</Link>
            </div>
          </MotionReveal>
          {isUiux ? <div className="ux-hero-visual"><UiuxPreview /></div> : <CourseVisual slug={slug} />}
        </div>
        <h2 className="sr-only">{d("facts.title")}</h2>
        <dl className="course-facts">
          {facts.map(({ Icon, label, value }, index) => (
            <MotionReveal key={label} className="course-fact" delay={index * .07}>
              <span className="course-fact-icon"><Icon size={20} aria-hidden="true" /></span>
              <div>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            </MotionReveal>
          ))}
        </dl>
      </section>

      <section className={`${container} course-section`} aria-labelledby="audience-title">
        <h2 id="audience-title" className={h2}>{d("audienceTitle")}</h2>
        <div className="course-audience">
          {audienceKeys.map((k, index) => (
            <MotionReveal key={k} className="course-audience-card" delay={index * .07}>
              <FiUser size={22} aria-hidden="true" />
              <p>{p(`audience.${k}`)}</p>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className={`${container} course-section`} aria-labelledby="tools-title">
        <h2 id="tools-title" className={h2}>{d("toolsTitle")}</h2>
        <ul className="course-tools">
          {tools.map((tool, index) => (
            <li key={tool}><MotionReveal className="course-tool-card" delay={Math.min(index * .045, .3)}><ToolLogo name={tool} /><span>{tool}</span></MotionReveal></li>
          ))}
        </ul>
      </section>

      <section className={`${container} course-section`} aria-labelledby="outcomes-title">
        <h2 id="outcomes-title" className={h2}>{d("outcomesTitle")}</h2>
        <ul className="course-outcomes">
          {outcomeKeys.map((k) => (
            <li key={k}>
              <FiCheckCircle size={20} aria-hidden="true" />
              <span>{p(`outcomes.${k}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {isUiux ? <UiuxSyllabus locale={locale} /> : <section className={`${container} course-section`} aria-labelledby="syllabus-title">
        <h2 id="syllabus-title" className={h2}>{d("syllabusTitle")}</h2>
        <div className="course-modules">
          {moduleKeys.map((k, i) => (
            <details key={k} className="course-module group" open={i === 0}>
              <summary>
                <span>
                  <span className="course-module-label">{d("module")} {i + 1}</span>
                  <h3>{p(`modules.${k}.title`)}</h3>
                </span>
                <FiChevronDown className="shrink-0 text-dark/50 transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p>{p(`modules.${k}.text`)}</p>
            </details>
          ))}
        </div>
      </section>}

      {isUiux && <UiuxFinal locale={locale} />}

      <section className={`${container} course-section course-highlight-grid`}>
        <div className="course-highlight">
          <FiAward size={30} aria-hidden="true" />
          <h2>{d("certTitle")}</h2>
          <p>{d("certText")}</p>
        </div>
        <div className="course-highlight">
          <FiBriefcase size={30} aria-hidden="true" />
          <h2>{d("careerTitle")}</h2>
          <p>{p("career")}</p>
        </div>
      </section>

      <section className={`${container} course-section`} aria-labelledby="mentor-title">
        <h2 id="mentor-title" className={h2}>{d("mentorTitle")}</h2>
        <div className="course-mentor">
          <Image src={`/media/mentors/mentor-${course.mentorPhoto}.jpg`} alt={t("home.teachers.photoAlt", { name: mentorName })} width={128} height={128} />
          <div>
            <h3>{mentorName}</h3>
            <p className="course-mentor-role">{t(`home.teachers.${course.mentor}.role`)}</p>
            <p className="course-mentor-text">{isUiux ? ux.mentorNote : d("mentorText")}</p>
          </div>
        </div>
      </section>

      <section className="faq-section course-faq-home" aria-labelledby="course-faq-title">
        <Image className="faq-orbit faq-orbit-left" src="/images/faq/left-orbits.svg" alt="" width={143} height={445} />
        <Image className="faq-orbit faq-orbit-right" src="/images/faq/right-orbits.svg" alt="" width={119} height={395} />
        <MotionReveal className="faq-panel">
          <div className="faq-intro">
            <h2 id="course-faq-title" className="section-title">{d("faqTitle")}</h2>
            <p>{t("faq.text")}</p>
            <Link href="/contact">{t("faq.apply")}</Link>
          </div>
          <div className="faq-list">
            {(isUiux ? ux.faq : faqKeys.map((k) => ({ q: d(`faq.${k}.question`), a: d(`faq.${k}.answer`) }))).map(({ q, a }, index) => (
              <details key={q} open={index === 0}>
                <summary>
                  <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{q}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
            <Link className="faq-all" href="/faq"><span aria-hidden="true">+</span>{t("faq.all")}</Link>
          </div>
        </MotionReveal>
      </section>

      {isUiux && <UiuxPricing locale={locale} />}

      <section id="apply" className={`${container} course-section scroll-mt-28`} aria-labelledby="apply-title">
        <div className="course-apply">
          <div className="course-apply-copy">
            <h2 id="apply-title" className={h2}>{d("applyTitle")}</h2>
            <p>{d("applyText")}</p>
          </div>
          <HomeApplyForm courseTitle={title} />
        </div>
      </section>
      {isUiux && <>
        <section className={`${container} course-section`} aria-labelledby="ux-related-title"><h2 id="ux-related-title" className={h2}>{ux.related}</h2><div className="ux-related">{courses.filter(item => ["graphic-design", "frontend"].includes(item.slug)).map(item => <Link key={item.slug} href={`/courses/${item.slug}`}><span><strong>{t(`home.courses.${item.key}.title`)}</strong><p>{t(`home.courses.${item.key}.text`)}</p></span><span aria-hidden="true">↗</span></Link>)}</div></section>
        <div className="ux-sticky-cta"><span>{title}</span><a href="#apply">{d("apply")} ↗</a></div>
      </>}
    </article>
  );
}
