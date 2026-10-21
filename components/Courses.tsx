import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { courses } from "@/lib/courses";
import "./Courses.css";
import MotionReveal from "./MotionReveal";


export default function Courses() {
  const t = useTranslations("home.courses");
  return (
    <section id="courses" className="academy-courses" aria-labelledby="courses-title">
      <div className="courses-inner">
        <MotionReveal className="courses-heading">
          <h2 id="courses-title" className="section-title">{t("heading")}</h2>
          <Link href="/contact" className="courses-apply">
            <Image src="/images/course-orbits.svg" alt="" fill sizes="360px" />
            <span>{t("apply")}</span>
          </Link>
        </MotionReveal>
        <MotionReveal className="courses-grid" delay={0.12}>
          {courses.map(({ key, slug }, index) => (
            <Link href={`/courses/${slug}`} key={key} className="course-card">
              <div className="course-card-heading">
                <h3>{t(`${key}.title`)}</h3>
                <span className="course-card-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </div>
              <p>{t(`${key}.text`)}</p>
              <p className="course-duration">{t("durationLabel")}: {t(`${key}.duration`)}</p>
              <Image className={index % 2 ? "course-art course-art-lime" : "course-art"} src="/images/course-stack.png" alt="" width={386} height={294} sizes="(max-width: 700px) 40vw, 230px" />
            </Link>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
