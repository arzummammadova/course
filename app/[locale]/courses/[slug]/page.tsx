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

const container = "mx-auto w-[90%] max-w-[1280px]";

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

  const h2 = "text-2xl font-semibold text-dark md:text-3xl";

  return (
    <article className="pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label={d("breadcrumb")} className={`${container} pt-8 text-sm`}>
        <ol className="flex flex-wrap items-center gap-2 text-dark/60">
          <li><Link href="/" className="hover:text-primary">{d("home")}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/#courses" className="hover:text-primary">{d("courses")}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-dark">{title}</li>
        </ol>
      </nav>

      <section className={`${container} mt-6`}>
        <div className="rounded-3xl bg-gradient-to-br from-primary to-primary-dark px-6 py-12 text-white md:px-12 md:py-16">
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base text-white/85 md:text-lg">{p("intro")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#apply" className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-dark transition hover:brightness-95">{d("apply")}</a>
            <Link href="/contact" className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">{d("consult")}</Link>
          </div>
        </div>
        <h2 className="sr-only">{d("facts.title")}</h2>
        <dl className="-mt-6 grid gap-4 px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-[0_4px_24px_rgba(15,56,135,0.08)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon size={20} aria-hidden="true" /></span>
              <div>
                <dt className="text-xs text-dark/60">{label}</dt>
                <dd className="mt-0.5 font-semibold text-dark">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} mt-16`} aria-labelledby="audience-title">
        <h2 id="audience-title" className={h2}>{d("audienceTitle")}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {audienceKeys.map((k) => (
            <div key={k} className="flex gap-3 rounded-2xl bg-white p-6">
              <FiUser className="mt-0.5 shrink-0 text-primary" size={20} aria-hidden="true" />
              <p className="text-dark/80">{p(`audience.${k}`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${container} mt-16`} aria-labelledby="outcomes-title">
        <h2 id="outcomes-title" className={h2}>{d("outcomesTitle")}</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {outcomeKeys.map((k) => (
            <li key={k} className="flex items-start gap-3 rounded-xl bg-white px-5 py-4">
              <FiCheckCircle className="mt-0.5 shrink-0 text-primary" size={20} aria-hidden="true" />
              <span className="text-dark/85">{p(`outcomes.${k}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${container} mt-16`} aria-labelledby="syllabus-title">
        <h2 id="syllabus-title" className={h2}>{d("syllabusTitle")}</h2>
        <div className="mt-6 space-y-3">
          {moduleKeys.map((k, i) => (
            <details key={k} className="group rounded-2xl bg-white px-6 py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-primary">{d("module")} {i + 1}</span>
                  <h3 className="font-semibold text-dark">{p(`modules.${k}.title`)}</h3>
                </span>
                <FiChevronDown className="shrink-0 text-dark/50 transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-dark/75">{p(`modules.${k}.text`)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${container} mt-16`} aria-labelledby="tools-title">
        <h2 id="tools-title" className={h2}>{d("toolsTitle")}</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {tools.map((tool) => (
            <li key={tool} className="rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-medium text-primary-dark">{tool}</li>
          ))}
        </ul>
      </section>

      <section className={`${container} mt-16 grid gap-6 md:grid-cols-2`}>
        <div className="rounded-3xl bg-white p-8">
          <FiAward className="text-primary" size={28} aria-hidden="true" />
          <h2 className="mt-4 text-xl font-semibold text-dark">{d("certTitle")}</h2>
          <p className="mt-2 text-dark/75">{d("certText")}</p>
        </div>
        <div className="rounded-3xl bg-dark p-8 text-white">
          <FiBriefcase className="text-accent" size={28} aria-hidden="true" />
          <h2 className="mt-4 text-xl font-semibold">{d("careerTitle")}</h2>
          <p className="mt-2 text-white/80">{p("career")}</p>
        </div>
      </section>

      <section className={`${container} mt-16`} aria-labelledby="mentor-title">
        <h2 id="mentor-title" className={h2}>{d("mentorTitle")}</h2>
        <div className="mt-6 flex flex-col items-start gap-6 rounded-3xl bg-white p-6 sm:flex-row sm:items-center md:p-8">
          <Image src={`/media/teacher-${course.mentorPhoto}.jpg`} alt={t("home.teachers.photoAlt", { name: mentorName })} width={120} height={120} className="h-28 w-28 rounded-2xl object-cover" />
          <div>
            <h3 className="text-lg font-semibold text-primary">{mentorName}</h3>
            <p className="mt-1 font-medium text-dark">{t(`home.teachers.${course.mentor}.role`)}</p>
            <p className="mt-2 text-dark/70">{d("mentorText")}</p>
          </div>
        </div>
      </section>

      <section className={`${container} mt-16`} aria-labelledby="course-faq-title">
        <h2 id="course-faq-title" className={h2}>{d("faqTitle")}</h2>
        <div className="mt-6 space-y-3">
          {faqKeys.map((k) => (
            <details key={k} className="group rounded-2xl bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="font-semibold text-dark">{d(`faq.${k}.question`)}</h3>
                <FiChevronDown className="shrink-0 text-dark/50 transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-dark/75">{d(`faq.${k}.answer`)}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="apply" className={`${container} mt-16 scroll-mt-28`} aria-labelledby="apply-title">
        <div className="grid items-center gap-8 rounded-3xl bg-accent/40 p-6 md:grid-cols-2 md:p-10">
          <div>
            <h2 id="apply-title" className={h2}>{d("applyTitle")}</h2>
            <p className="mt-3 text-dark/80">{d("applyText")}</p>
          </div>
          <HomeApplyForm />
        </div>
      </section>
    </article>
  );
}
