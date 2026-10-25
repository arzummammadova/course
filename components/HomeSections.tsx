import Image from "next/image";
import { useTranslations } from "next-intl";
import HomeApplyForm from "./HomeApplyForm";
import "./HomeSections.css";
import MotionReveal from "./MotionReveal";

const advantages = [
  ["a1", "academic-transcript-3d"],
  ["a2", "practical-learning-3d"],
  ["a3", "final-project-3d"],
  ["a4", "career-support-3d"],
  ["a5", "mentorship-3d"],
  ["a6", "international-certificate-3d"],
] as const;

export default function HomeSections() {
  const t = useTranslations("home");
  return (
    <>
      <section className="home-application" aria-labelledby="application-title">
        <div className="home-application-inner">
          <div className="application-liquid-decor" aria-hidden="true">
            <span className="application-liquid-drop application-liquid-drop-one" />
            <span className="application-liquid-drop application-liquid-drop-two" />
            <span className="application-liquid-drop application-liquid-drop-three" />
          </div>
          <MotionReveal className="home-application-copy" direction="left">
            <h2 id="application-title" className="section-title">{t("application.title")} <span>{t("application.accent")}</span></h2>
            <p>{t("application.text")}</p>
            <div className="home-advisor">
              <Image src="/media/mentors/mentor-2.jpg" alt={t("application.advisorAlt")} width={64} height={64} />
              <div><strong>{t("application.advisor")}</strong><span>{t("application.advisorRole")}</span></div>
            </div>
          </MotionReveal>
          <MotionReveal direction="right" delay={0.12}><HomeApplyForm /></MotionReveal>
          {/* <svg className="application-orbits" viewBox="0 0 390 100" fill="none" aria-hidden="true"><ellipse cx="120" cy="63" rx="145" ry="34" /><ellipse cx="128" cy="58" rx="172" ry="40" /><ellipse cx="138" cy="52" rx="197" ry="46" /></svg> */}
        </div>
      </section>

      <section className="advantages-section" aria-labelledby="advantages-title">
        <div className="advantages-inner">
          <MotionReveal><h2 id="advantages-title" className="section-title advantages-title">{t("advantages.title")} <span>{t("advantages.accent")}</span></h2></MotionReveal>
          <MotionReveal className="advantages-track" delay={0.12}>
            {advantages.map(([key, image]) => (
              <article className="advantage-card" key={key}>
                <div className="advantage-art"><Image src={`/images/advantages/${image}.svg`} alt="" fill sizes="240px" /></div>
                <h3>{t(`advantages.${key}.title`)}</h3>
                <p>{t(`advantages.${key}.text`)}</p>
              </article>
            ))}
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
